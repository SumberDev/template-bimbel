/**
 * Scene spanduk: satu foto unggulan sebagai kain yang berkibar pelan (gelombang di vertex shader lewat onBeforeCompile),
 * dipasang pada tiang. Bereaksi sedikit pada pointer. Teks promo tetap HTML di luar canvas.
 */
import {
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	Group,
	Mesh,
	PlaneGeometry,
	CylinderGeometry,
	SphereGeometry,
	MeshStandardMaterial,
	DirectionalLight,
	AmbientLight,
	CanvasTexture,
	DoubleSide,
	SRGBColorSpace,
	ACESFilmicToneMapping,
	MeshBasicMaterial,
	Color
} from 'three';
import { asset } from '../../utils/paths.js';

const CW = 1024;
const CH = 640;

/** Gambar dasar kain: krem, garis lengkung paralel, lalu foto bila sudah termuat. */
function paintCloth(g, img) {
	g.fillStyle = '#f6e9c9';
	g.fillRect(0, 0, CW, CH);
	if (img) {
		const bw = CW - 96;
		const bh = CH - 200;
		const r = Math.max(bw / img.width, bh / img.height);
		g.save();
		roundRect(g, 48, 40, bw, bh, 36);
		g.clip();
		g.drawImage(img, (CW - img.width * r) / 2, 40 + (bh - img.height * r) / 2, img.width * r, img.height * r);
		g.restore();
		g.lineWidth = 6;
		g.strokeStyle = '#3b2418';
		roundRect(g, 48, 40, bw, bh, 36);
		g.stroke();
	}
	// garis lengkung paralel di bawah foto
	const cols = ['#c0392f', '#f0c75a', '#3b2418'];
	g.lineWidth = 26;
	g.lineCap = 'round';
	cols.forEach((c, i) => {
		g.strokeStyle = c;
		g.beginPath();
		g.moveTo(40, CH - 120 + i * 36);
		g.bezierCurveTo(CW * 0.35, CH - 190 + i * 36, CW * 0.6, CH - 40 + i * 36, CW - 40, CH - 130 + i * 36);
		g.stroke();
	});
}
function roundRect(g, x, y, w, h, r) {
	g.beginPath();
	g.moveTo(x + r, y);
	g.arcTo(x + w, y, x + w, y + h, r);
	g.arcTo(x + w, y + h, x, y + h, r);
	g.arcTo(x, y + h, x, y, r);
	g.arcTo(x, y, x + w, y, r);
	g.closePath();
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
	const camera = new PerspectiveCamera(30, width / Math.max(1, height), 0.1, 60);
	let aspect = width / Math.max(1, height);

	const cv = document.createElement('canvas');
	cv.width = CW;
	cv.height = CH;
	const g = cv.getContext('2d');
	paintCloth(g, null);
	const tex = new CanvasTexture(cv);
	tex.colorSpace = SRGBColorSpace;
	tex.anisotropy = 4;
	const img = new Image();
	let disposed = false;
	img.onload = () => {
		if (disposed) return;
		paintCloth(g, img);
		tex.needsUpdate = true;
	};
	img.src = asset('/photos/foto-02.webp');

	const uniforms = { uTime: { value: reducedMotion ? 0.6 : 0 }, uPointer: { value: 0 } };
	const clothW = 3.5;
	const clothH = (clothW * CH) / CW;
	const mat = new MeshStandardMaterial({ map: tex, roughness: 0.85, metalness: 0, side: DoubleSide });
	mat.onBeforeCompile = (shader) => {
		shader.uniforms.uTime = uniforms.uTime;
		shader.uniforms.uPointer = uniforms.uPointer;
		shader.vertexShader = shader.vertexShader
			.replace(
				'#include <common>',
				`#include <common>
				uniform float uTime;
				uniform float uPointer;
				float wavez(vec2 p, float k) {
					return (sin(p.x * 3.1 - uTime * 2.1) * 0.11 + sin(p.x * 6.3 - uTime * 3.2 + p.y * 2.4) * 0.035) * k * (1.0 + uPointer * 0.35);
				}
				vec2 wavegrad(vec2 p, float k) {
					float dx = (cos(p.x * 3.1 - uTime * 2.1) * 3.1 * 0.11 + cos(p.x * 6.3 - uTime * 3.2 + p.y * 2.4) * 6.3 * 0.035) * k * (1.0 + uPointer * 0.35);
					float dy = cos(p.x * 6.3 - uTime * 3.2 + p.y * 2.4) * 2.4 * 0.035 * k;
					return vec2(dx, dy);
				}`
			)
			.replace(
				'#include <beginnormal_vertex>',
				`float kk = clamp(uv.x, 0.0, 1.0);
				kk = kk * kk * (1.4 - 0.4 * kk);
				vec2 gr = wavegrad(position.xy, kk);
				vec3 objectNormal = normalize(vec3(-gr.x, -gr.y, 1.0));
				#ifdef USE_TANGENT
				vec3 objectTangent = vec3( tangent.xyz );
				#endif`
			)
			.replace(
				'#include <begin_vertex>',
				`vec3 transformed = vec3( position );
				transformed.z += wavez(position.xy, kk);
				transformed.y -= kk * 0.04 * sin(uTime * 1.4 + position.x);`
			);
	};
	const cloth = new Mesh(new PlaneGeometry(clothW, clothH, 64, 32), mat);
	cloth.position.set(clothW / 2 + 0.08, -0.12, 0);

	const poleMat = new MeshStandardMaterial({ color: 0x3b2418, roughness: 0.5, metalness: 0.2 });
	const capMat = new MeshStandardMaterial({ color: colors.accent, roughness: 0.3, metalness: 0.4 });
	const pole = new Mesh(new CylinderGeometry(0.05, 0.06, 2.9, 20), poleMat);
	pole.position.set(0, -0.2, 0);
	const finial = new Mesh(new SphereGeometry(0.11, 24, 16), capMat);
	finial.position.set(0, 1.3, 0);
	const base = new Mesh(new CylinderGeometry(0.32, 0.38, 0.12, 36), poleMat);
	base.position.set(0, -1.66, 0);

	const shadowC = document.createElement('canvas');
	shadowC.width = shadowC.height = 128;
	const sg = shadowC.getContext('2d');
	const gr = sg.createRadialGradient(64, 64, 6, 64, 64, 64);
	gr.addColorStop(0, 'rgba(40,20,10,0.5)');
	gr.addColorStop(1, 'rgba(40,20,10,0)');
	sg.fillStyle = gr;
	sg.fillRect(0, 0, 128, 128);
	const shTex = new CanvasTexture(shadowC);
	const shadow = new Mesh(new PlaneGeometry(1.8, 1.8), new MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.set(0, -1.72, 0);

	const rig = new Group();
	rig.add(cloth, pole, finial, base, shadow);
	rig.position.x = -clothW / 2 - 0.1;
	scene.add(rig);

	const amb = new AmbientLight(0xffffff, 1.1);
	scene.add(amb);
	const key = new DirectionalLight(0xfff0d6, 2.4);
	key.position.set(-3, 5, 6);
	scene.add(key);

	function frame() {
		const k = Math.max(1, 1.25 / aspect);
		camera.aspect = aspect;
		camera.position.set(0, 0.15, 7.6 * k);
		camera.lookAt(0, -0.1, 0);
		camera.updateProjectionMatrix();
	}
	frame();

	function applyColors(c) {
		capMat.color.setHex(c.accent);
		const dark = new Color(c.page).getHSL({ h: 0, s: 0, l: 0 }).l < 0.4;
		renderer.toneMappingExposure = dark ? 0.8 : 1;
		amb.intensity = dark ? 0.7 : 1.1;
		key.intensity = dark ? 1.8 : 2.4;
	}
	applyColors(colors);

	let px = 0;
	let cx = 0;
	let last = -1;
	let cost = 0;
	let slow = 0;
	let frozen = false;
	let wakeAt = -1;
	let wake = false;
	return {
		render(time) {
			// animasi aktif beberapa detik setelah terlihat atau saat pointer bergerak, lalu diam (hemat CPU/GPU)
			if (wakeAt < 0 || wake) {
				wakeAt = time;
				wake = false;
			}
			if (frozen || time - wakeAt > 6) return;
			if (last >= 0 && time - last < 0.032) return;
			last = time;
			const t0 = performance.now();
			cx += (px - cx) * 0.08;
			if (!reducedMotion) uniforms.uTime.value = time;
			uniforms.uPointer.value = Math.abs(cx);
			rig.rotation.y = cx * 0.22;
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
		pointer(x) {
			wake = true;
			px = Math.max(-1, Math.min(1, x));
		},
		dispose() {
			disposed = true;
			scene.traverse((o) => {
				if (o.isMesh) {
					o.geometry.dispose();
					o.material.map?.dispose();
					o.material.dispose();
				}
			});
			tex.dispose();
			shTex.dispose();
			renderer.dispose();
		}
	};
}
