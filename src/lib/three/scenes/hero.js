/**
 * Scene hero: satu buku terbuka (halaman melengkung berlapis) dengan pensil berbevel dan penghapus,
 * di atas podium etalase. Kamera berayun pelan mengikuti pointer. Hanya file di folder ini yang boleh mengimpor 'three'.
 */
import {
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	Group,
	Mesh,
	PlaneGeometry,
	CylinderGeometry,
	ConeGeometry,
	CapsuleGeometry,
	LatheGeometry,
	TorusGeometry,
	BoxGeometry,
	MeshStandardMaterial,
	MeshLambertMaterial,
	DirectionalLight,
	CanvasTexture,
	Vector2,
	Vector3,
	Color,
	DoubleSide,
	SRGBColorSpace,
	ACESFilmicToneMapping,
	HemisphereLight,
	MeshBasicMaterial
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const PAGE_W = 1.95;
const PAGE_D = 2.7;
const LAYERS = 10;

/** Tekstur halaman buku tulis: garis biru-abu diganti garis krem tua + margin merah. */
function pageTexture(flip) {
	const c = document.createElement('canvas');
	c.width = 512;
	c.height = 704;
	const g = c.getContext('2d');
	g.fillStyle = '#fbf3df';
	g.fillRect(0, 0, 512, 704);
	g.strokeStyle = 'rgba(120, 90, 60, 0.28)';
	g.lineWidth = 2;
	for (let y = 120; y < 680; y += 36) {
		g.beginPath();
		g.moveTo(40, y);
		g.lineTo(480, y);
		g.stroke();
	}
	g.strokeStyle = 'rgba(190, 60, 50, 0.55)';
	g.lineWidth = 3;
	const mx = flip ? 462 : 50;
	g.beginPath();
	g.moveTo(mx, 0);
	g.lineTo(mx, 704);
	g.stroke();
	// coretan tangan: soal hitung dan bintang
	g.strokeStyle = 'rgba(60, 40, 30, 0.7)';
	g.lineWidth = 4;
	g.lineCap = 'round';
	g.lineJoin = 'round';
	if (!flip) {
		g.beginPath();
		g.moveTo(90, 160);
		g.bezierCurveTo(130, 120, 170, 200, 210, 150);
		g.moveTo(90, 232);
		g.bezierCurveTo(140, 200, 170, 260, 250, 226);
		g.moveTo(90, 304);
		g.lineTo(230, 304);
		g.stroke();
		g.fillStyle = 'rgba(214, 160, 40, 0.9)';
		star(g, 380, 420, 46, 20, 5);
	} else {
		g.beginPath();
		g.moveTo(90, 160);
		g.lineTo(150, 160);
		g.lineTo(150, 230);
		g.closePath();
		g.moveTo(190, 232);
		g.bezierCurveTo(240, 140, 330, 140, 380, 232);
		g.stroke();
		g.fillStyle = 'rgba(190, 60, 50, 0.85)';
		g.beginPath();
		g.arc(380, 480, 30, 0, Math.PI * 2);
		g.fill();
	}
	const tex = new CanvasTexture(c);
	tex.colorSpace = SRGBColorSpace;
	tex.anisotropy = 4;
	return tex;
}
function star(g, cx, cy, R, r, n) {
	g.beginPath();
	for (let i = 0; i < n * 2; i++) {
		const rad = i % 2 ? r : R;
		const a = (Math.PI / n) * i - Math.PI / 2;
		g.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
	}
	g.closePath();
	g.fill();
}

/** Bayangan kontak: gradasi radial gelap transparan. */
function shadowTexture() {
	const c = document.createElement('canvas');
	c.width = c.height = 256;
	const g = c.getContext('2d');
	const grad = g.createRadialGradient(128, 128, 20, 128, 128, 128);
	grad.addColorStop(0, 'rgba(40, 20, 10, 0.55)');
	grad.addColorStop(0.6, 'rgba(40, 20, 10, 0.18)');
	grad.addColorStop(1, 'rgba(40, 20, 10, 0)');
	g.fillStyle = grad;
	g.fillRect(0, 0, 256, 256);
	return new CanvasTexture(c);
}

/** Satu sisi halaman: tumpukan plane yang melengkung dari punggung buku. side = +1 kanan, -1 kiri. */
function buildPages(side, material, topMaterial) {
	const group = new Group();
	for (let i = 0; i < LAYERS; i++) {
		const t = i / (LAYERS - 1);
		const geo = new PlaneGeometry(PAGE_W, PAGE_D, 36, 1);
		geo.rotateX(-Math.PI / 2);
		const pos = geo.attributes.position;
		for (let v = 0; v < pos.count; v++) {
			const x = pos.getX(v) + PAGE_W / 2; // 0..W dari punggung
			const u = Math.min(1, Math.max(0, x / PAGE_W));
			const bow = 0.46 * Math.sin(Math.PI * Math.pow(u, 0.55)) * (0.3 + 0.7 * t) * (1 - 0.25 * u);
			pos.setX(v, side * x);
			pos.setY(v, 0.07 + i * 0.011 + bow);
			if (side === -1) geo.attributes.uv.setX(v, 1 - u);
		}
		geo.computeVertexNormals();
		const m = new Mesh(geo, i === LAYERS - 1 ? topMaterial : material);
		group.add(m);
	}
	return group;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ context: WebGL2RenderingContext, width: number, height: number, dpr: number, colors: Record<string, number>, reducedMotion: boolean }} opts
 */
export default function createScene(canvas, { context, width, height, dpr, colors, reducedMotion }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.setPixelRatio(dpr);
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);
	renderer.toneMapping = ACESFilmicToneMapping;
	renderer.outputColorSpace = SRGBColorSpace;

	const scene = new Scene();
	const hemi = new HemisphereLight(0xfff4e0, 0x6b4a32, 1.5);
	scene.add(hemi);

	const camera = new PerspectiveCamera(30, width / Math.max(1, height), 0.1, 60);
	const lookAt = new Vector3(0, -0.45, 0);
	const rig = new Group();
	scene.add(rig);

	// ---- podium ----
	const podiumMat = new MeshStandardMaterial({ color: 0xe8c36a, roughness: 0.34, metalness: 0.05 });
	const ringMat = new MeshStandardMaterial({ color: 0x3b2418, roughness: 0.4, metalness: 0.1 });
	const profile = [
		new Vector2(0, 0),
		new Vector2(2.7, 0),
		new Vector2(2.78, 0.04),
		new Vector2(2.8, 0.1),
		new Vector2(2.8, 0.34),
		new Vector2(2.74, 0.4),
		new Vector2(2.5, 0.42),
		new Vector2(0, 0.42)
	];
	const podium = new Mesh(new LatheGeometry(profile, 72), podiumMat);
	podium.position.y = -1.0;
	podium.scale.set(0.88, 1, 0.88);
	rig.add(podium);
	const ring = new Mesh(new TorusGeometry(2.52, 0.035, 12, 96), ringMat);
	ring.rotation.x = Math.PI / 2;
	ring.position.y = -1.0 + 0.425;
	ring.scale.set(0.88, 0.88, 0.88);
	rig.add(ring);
	const ring2 = new Mesh(new CylinderGeometry(2.84, 2.84, 0.06, 72, 1, true), ringMat);
	ring2.position.y = -1.0 + 0.24;
	ring2.scale.set(0.88, 1, 0.88);
	rig.add(ring2);

	// ---- buku ----
	const book = new Group();
	book.position.y = -1.0 + 0.42;
	rig.add(book);
	const coverMat = new MeshStandardMaterial({ color: colors.primary, roughness: 0.55, metalness: 0.05 });
	const pageMat = new MeshLambertMaterial({ color: 0xf6ead0, side: DoubleSide });
	const edgeMat = new MeshLambertMaterial({ color: 0xfff7e4, side: DoubleSide });
	const texL = pageTexture(false);
	const texR = pageTexture(true);
	const topL = new MeshStandardMaterial({ map: texL, roughness: 0.9, side: DoubleSide });
	const topR = new MeshStandardMaterial({ map: texR, roughness: 0.9, side: DoubleSide });
	for (const side of [-1, 1]) {
		const cover = new Mesh(new RoundedBoxGeometry(PAGE_W + 0.22, 0.09, PAGE_D + 0.2, 4, 0.035), coverMat);
		cover.position.set(side * (PAGE_W / 2 + 0.07), 0.04, 0);
		cover.rotation.z = side * -0.035;
		book.add(cover);
		const pages = buildPages(side, side === 1 ? pageMat : edgeMat, side === 1 ? topR : topL);
		pages.position.x = side * 0.05;
		book.add(pages);
	}
	const spine = new Mesh(new CylinderGeometry(0.11, 0.11, PAGE_D + 0.2, 20), coverMat);
	spine.rotation.x = Math.PI / 2;
	spine.position.set(0, 0.06, 0);
	book.add(spine);
	// pita pembatas
	const ribbonMat = new MeshStandardMaterial({ color: 0xf0c75a, roughness: 0.6 });
	const ribbon = new Mesh(new BoxGeometry(0.08, 0.012, 1.0), ribbonMat);
	ribbon.position.set(0.02, 0.5, PAGE_D / 2 + 0.38);
	ribbon.rotation.x = 0.28;
	book.add(ribbon);

	// ---- pensil (heksagonal, berbevel) ----
	const pencil = new Group();
	const bodyMat = new MeshStandardMaterial({ color: 0xf0c75a, roughness: 0.38, metalness: 0.05 });
	const body = new Mesh(new CylinderGeometry(0.085, 0.085, 1.9, 6), bodyMat);
	const stripe = new Mesh(new CylinderGeometry(0.0865, 0.0865, 0.1, 6), new MeshStandardMaterial({ color: 0x3b2418, roughness: 0.5 }));
	stripe.position.y = 0.25;
	const wood = new Mesh(new ConeGeometry(0.085, 0.32, 24, 1), new MeshStandardMaterial({ color: 0xe6c08a, roughness: 0.8 }));
	wood.position.y = -1.11;
	const lead = new Mesh(new ConeGeometry(0.027, 0.1, 16, 1), new MeshStandardMaterial({ color: 0x2a1c14, roughness: 0.4 }));
	lead.position.y = -1.22;
	const ferrule = new Mesh(new CylinderGeometry(0.09, 0.09, 0.16, 28), new MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.35, metalness: 0.5 }));
	ferrule.position.y = 1.03;
	const eraser = new Mesh(new CapsuleGeometry(0.082, 0.11, 8, 20), new MeshStandardMaterial({ color: 0xe0605a, roughness: 0.7 }));
	eraser.position.y = 1.19;
	pencil.add(body, stripe, wood, lead, ferrule, eraser);
	pencil.rotation.set(0, 0, Math.PI / 2);
	const pencilWrap = new Group();
	pencilWrap.add(pencil);
	pencilWrap.position.set(0.95, 0.67, 0.22);
	pencilWrap.rotation.y = -0.5;
	book.add(pencilWrap);

	// ---- penghapus balok ----
	const rub = new Group();
	const rubBody = new Mesh(new RoundedBoxGeometry(0.62, 0.2, 0.3, 4, 0.05), new MeshStandardMaterial({ color: 0xfff7e4, roughness: 0.75 }));
	const rubSleeve = new Mesh(new RoundedBoxGeometry(0.34, 0.215, 0.315, 4, 0.05), new MeshStandardMaterial({ color: 0x3b2418, roughness: 0.6 }));
	rub.add(rubBody, rubSleeve);
	rub.position.set(-1.1, 0.63, 0.6);
	rub.rotation.y = 0.45;
	book.add(rub);

	// ---- bayangan kontak ----
	const shadowTex = shadowTexture();
	const shadow = new Mesh(new PlaneGeometry(7.2, 7.2), new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.y = -1.0 - 0.02;
	rig.add(shadow);

	// ---- cahaya ----
	const key = new DirectionalLight(0xfff0d6, 2.6);
	key.position.set(-4, 7, 6);
	scene.add(key);
	const rim = new DirectionalLight(0xffc98a, 1.1);
	rim.position.set(5, 3, -5);
	scene.add(rim);

	let px = 0;
	let py = 0;
	let cx = 0;
	let cy = 0;
	let aspect = width / Math.max(1, height);

	function frame() {
		const dist = 7.3 * Math.max(1, 1.15 / aspect);
		camera.aspect = aspect;
		camera.position.set(0, 3.3 * Math.max(1, 1.15 / aspect) ** 0.5, dist);
		camera.lookAt(lookAt);
		camera.updateProjectionMatrix();
	}
	frame();

	function applyColors(c) {
		coverMat.color.setHex(c.primary);
		ribbonMat.color.setHex(c.accent);
		const lum = new Color(c.page).getHSL({ h: 0, s: 0, l: 0 }).l;
		const dark = lum < 0.4;
		renderer.toneMappingExposure = dark ? 0.8 : 0.92;
		hemi.intensity = dark ? 0.8 : 1.5;
		podiumMat.color.setHex(dark ? 0xa8843a : 0xe8c36a);
		key.intensity = dark ? 1.5 : 1.9;
	}
	applyColors(colors);

	let last = -1;
	let cost = 0;
	let slow = 0;
	let frozen = false;
	let wakeAt = -1;
	let wake = false;
	return {
		render(time) {
			// perangkat lambat (tanpa GPU): turunkan laju gambar supaya halaman tetap responsif
			// animasi aktif beberapa detik setelah terlihat atau saat pointer bergerak, lalu diam (hemat CPU/GPU)
			if (wakeAt < 0 || wake) {
				wakeAt = time;
				wake = false;
			}
			if (frozen || time - wakeAt > 5) return;
			if (last >= 0 && time - last < 0.032) return;
			last = time;
			const t0 = performance.now();
			// redam gerak pointer
			cx += (px - cx) * 0.06;
			cy += (py - cy) * 0.06;
			const sway = reducedMotion ? 0 : Math.sin(time * 0.45) * 0.1;
			rig.rotation.y = -0.28 + cx * 0.4 + sway;
			rig.rotation.x = 0.04 + cy * 0.08;
			book.position.y = -1.0 + 0.42 + (reducedMotion ? 0 : Math.sin(time * 0.9) * 0.012);
			renderer.render(scene, camera);
			cost = cost * 0.7 + (performance.now() - t0) * 0.3;
			// tanpa GPU: setelah beberapa frame lambat, berhenti menganimasi (gambar tetap tampil)
			slow = cost > 40 ? slow + 1 : 0;
			if (slow >= 5) frozen = true;
		},
		resize(w, h) {
			renderer.setSize(w, h, false);
			aspect = w / Math.max(1, h);
			frame();
			renderer.render(scene, camera);
		},
		setColors(c) {
			applyColors(c);
			renderer.render(scene, camera);
		},
		pointer(x, y) {
			wake = true;
			px = Math.max(-1, Math.min(1, x));
			py = Math.max(-1, Math.min(1, y));
		},
		dispose() {
			scene.traverse((o) => {
				if (o.isMesh) {
					o.geometry.dispose();
					const mats = Array.isArray(o.material) ? o.material : [o.material];
					for (const m of mats) {
						m.map?.dispose();
						m.dispose();
					}
				}
			});
			shadowTex.dispose();
			renderer.dispose();
		}
	};
}
