/** Ilustrasi SVG buatan sendiri. Warna dari token tema sehingga ikut terang/gelap. */
import { t } from '../i18n/index.js';

/** Kanopi bergaris berumbai (etalase). */
export function Awning({ className = '' }) {
	const n = 18;
	return (
		<svg viewBox="0 0 1800 64" preserveAspectRatio="none" className={className} aria-hidden="true">
			{Array.from({ length: n }, (_, i) => (
				<g key={i}>
					<rect x={i * 100} y="0" width="100" height="40" fill={i % 2 ? 'var(--cream)' : 'var(--primary)'} />
					<path d={`M${i * 100} 38 h100 v6 a50 22 0 0 1 -100 0 z`} fill={i % 2 ? 'var(--cream)' : 'var(--primary)'} stroke="var(--ink)" strokeWidth="3" />
				</g>
			))}
			<rect x="0" y="0" width="1800" height="6" fill="var(--ink)" />
		</svg>
	);
}

/** Fallback hero tanpa WebGL: buku terbuka + pensil di atas podium. */
export function BookArt({ className = '' }) {
	return (
		<svg viewBox="0 0 600 460" className={className} aria-hidden="true">
			<ellipse cx="300" cy="400" rx="230" ry="40" fill="var(--ink)" opacity="0.18" />
			<path d="M70 360 h460 v28 a230 34 0 0 1 -460 0 z" fill="var(--accent)" stroke="var(--ink)" strokeWidth="4" />
			<ellipse cx="300" cy="360" rx="230" ry="34" fill="var(--surface)" stroke="var(--ink)" strokeWidth="4" />
			<path d="M120 330 L300 350 L480 330 L480 345 L300 366 L120 345 Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
			<path d="M130 325 C170 260 250 240 300 270 L300 345 L130 330 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
			<path d="M470 325 C430 260 350 240 300 270 L300 345 L470 330 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
			<g stroke="var(--line)" strokeWidth="3" strokeLinecap="round">
				<path d="M160 300 q50 -34 110 -12" />
				<path d="M160 318 q50 -30 110 -10" />
				<path d="M440 300 q-50 -34 -110 -12" />
				<path d="M440 318 q-50 -30 -110 -10" />
			</g>
			<g transform="rotate(-24 380 250)">
				<rect x="250" y="236" width="230" height="26" rx="6" fill="var(--accent)" stroke="var(--ink)" strokeWidth="4" />
				<path d="M250 236 l-44 13 l44 13 z" fill="var(--surface-2)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
				<rect x="480" y="236" width="20" height="26" fill="var(--line)" stroke="var(--ink)" strokeWidth="4" />
				<rect x="500" y="236" width="26" height="26" rx="10" fill="var(--primary)" stroke="var(--ink)" strokeWidth="4" />
			</g>
		</svg>
	);
}

/** Peta lingkungan sekitar Bimbel Rawit (gaya papan petunjuk). */
export function MapArt({ className = '' }) {
	return (
		<svg viewBox="0 0 640 460" className={className} role="img" aria-label={t('landing.visit.mapLabel')}>
			<rect width="640" height="460" fill="var(--surface-2)" />
			<path d="M0 360 C120 330 200 400 330 370 S560 330 640 350 L640 460 L0 460 Z" fill="var(--chart-3)" opacity="0.28" />
			<path d="M-10 392 C130 360 220 430 340 398 S560 360 650 380" fill="none" stroke="var(--chart-3)" strokeWidth="16" opacity="0.5" strokeLinecap="round" />
			<g stroke="var(--surface)" strokeLinecap="round" fill="none">
				<path d="M-10 120 H650" strokeWidth="26" />
				<path d="M150 -10 V330" strokeWidth="22" />
				<path d="M470 -10 V330" strokeWidth="22" />
				<path d="M-10 250 C150 230 330 290 650 230" strokeWidth="18" />
			</g>
			<g stroke="var(--line)" strokeLinecap="round" fill="none" strokeDasharray="10 12" strokeWidth="2.5">
				<path d="M-10 120 H650" />
				<path d="M150 -10 V330" />
				<path d="M470 -10 V330" />
			</g>
			<g fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.5" opacity="0.9">
				<rect x="188" y="146" width="70" height="46" rx="8" />
				<rect x="368" y="150" width="60" height="40" rx="8" />
				<rect x="360" y="48" width="84" height="46" rx="8" />
				<rect x="30" y="140" width="84" height="64" rx="8" />
				<rect x="506" y="146" width="90" height="50" rx="8" />
				<rect x="190" y="30" width="60" height="64" rx="8" />
			</g>
			<g>
				<path d="M320 210 c-30 -34 -52 -52 -52 -80 a52 52 0 1 1 104 0 c0 28 -22 46 -52 80 z" transform="translate(0 -6)" fill="var(--primary)" stroke="var(--ink)" strokeWidth="4" />
				<circle cx="320" cy="124" r="21" fill="var(--cream)" stroke="var(--ink)" strokeWidth="3" />
				<path d="M320 111 l4.6 9.4 10.4 1.5 -7.5 7.3 1.8 10.3 -9.3 -4.9 -9.3 4.9 1.8 -10.3 -7.5 -7.3 10.4 -1.5 z" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
			</g>
			<g className="fill-fg text-[15px] font-semibold" fontFamily="var(--font-sans)">
				<text x="338" y="226" className="fill-fg">{t('landing.visit.mapSelf')}</text>
				<text x="486" y="116" className="fill-muted text-[13px]">{t('landing.visit.mapStation')}</text>
				<text x="40" y="236" className="fill-muted text-[13px]">{t('landing.visit.mapStreet')}</text>
				<text x="378" y="430" className="fill-muted text-[13px]">{t('landing.visit.mapRiver')}</text>
				<text x="176" y="350" className="fill-muted text-[13px]">{t('landing.visit.mapPark')}</text>
			</g>
			<g transform="translate(578 40)" fill="var(--ink)">
				<circle r="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
				<path d="M0 -16 L7 6 L0 2 L-7 6 Z" fill="var(--primary)" />
			</g>
		</svg>
	);
}

/** Ilustrasi ruang belajar penuh layar untuk halaman masuk. */
export function ClassroomScene({ className = '' }) {
	return (
		<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
			<rect width="1600" height="900" fill="var(--surface-2)" />
			<rect y="690" width="1600" height="210" fill="var(--line)" />
			<rect y="684" width="1600" height="12" fill="var(--ink)" />
			{/* garis lengkung paralel */}
			<g fill="none" strokeLinecap="round">
				<path d="M-40 760 C300 560 700 520 1000 380 S1500 120 1700 160" stroke="var(--primary)" strokeWidth="46" />
				<path d="M-40 820 C320 630 720 590 1020 450 S1500 200 1700 240" stroke="var(--accent)" strokeWidth="30" />
				<path d="M-40 866 C340 690 740 650 1040 520 S1500 280 1700 320" stroke="var(--ink)" strokeWidth="16" />
			</g>
			{/* jendela lengkung */}
			<g transform="translate(120 90)">
				<path d="M0 420 V150 a150 150 0 0 1 300 0 V420 Z" fill="var(--page)" stroke="var(--ink)" strokeWidth="10" />
				<circle cx="190" cy="130" r="46" fill="var(--accent)" />
				<path d="M0 340 C60 300 120 330 170 306 S260 300 300 320 V420 H0 Z" fill="var(--chart-3)" opacity="0.6" />
				<path d="M150 0 V420 M0 220 H300" stroke="var(--ink)" strokeWidth="8" />
			</g>
			{/* papan tulis */}
			<g transform="translate(560 120)">
				<rect width="520" height="300" rx="22" fill="var(--chart-3)" stroke="var(--ink)" strokeWidth="12" />
				<g stroke="var(--cream)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9">
					<path d="M60 230 V70 M60 230 H250" />
					<path d="M60 230 L200 90 L250 230" />
					<path d="M90 190 q18 0 18 -22" />
					<path d="M310 90 H460 M310 140 H430 M310 190 H470" />
					<path d="M340 240 q40 -50 80 0 t80 0" />
				</g>
				<rect x="40" y="318" width="440" height="18" rx="9" fill="var(--ink)" />
				<rect x="70" y="308" width="46" height="12" rx="4" fill="var(--cream)" />
				<rect x="130" y="308" width="30" height="12" rx="4" fill="var(--accent)" />
			</g>
			{/* jam dinding */}
			<g transform="translate(1180 160)">
				<circle r="62" fill="var(--surface)" stroke="var(--ink)" strokeWidth="9" />
				<path d="M0 0 V-38 M0 0 L26 14" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
				<circle r="6" fill="var(--primary)" />
			</g>
			{/* rak buku */}
			<g transform="translate(1260 300)">
				<rect width="300" height="390" rx="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="10" />
				<path d="M0 130 H300 M0 260 H300" stroke="var(--ink)" strokeWidth="8" />
				{[
					[20, 40, 'var(--primary)'], [58, 24, 'var(--accent)'], [88, 48, 'var(--ink)'], [142, 34, 'var(--chart-3)'], [182, 44, 'var(--primary)'], [232, 30, 'var(--accent)'],
					[24, 28, 'var(--chart-3)'], [58, 50, 'var(--primary)'], [114, 26, 'var(--ink)'], [146, 52, 'var(--accent)'], [204, 34, 'var(--chart-4)'],
					[20, 52, 'var(--accent)'], [78, 30, 'var(--primary)'], [114, 44, 'var(--chart-3)'], [164, 26, 'var(--ink)']
				].map(([x, w, c], i) => {
					const row = i < 6 ? 0 : i < 11 ? 1 : 2;
					const h = 78 + ((i * 7) % 4) * 10;
					return <rect key={i} x={x} y={(row + 1) * 130 - h - (row === 2 ? 0 : 4)} width={w} height={h} rx="4" fill={c} stroke="var(--ink)" strokeWidth="4" />;
				})}
			</g>
			{/* lampu gantung */}
			{[380, 800, 1160].map((x) => (
				<g key={x}>
					<path d={`M${x} 0 V60`} stroke="var(--ink)" strokeWidth="6" />
					<path d={`M${x - 46} 120 a46 56 0 0 1 92 0 z`} fill="var(--accent)" stroke="var(--ink)" strokeWidth="6" />
				</g>
			))}
			{/* meja belajar */}
			<g transform="translate(220 560)">
				<rect x="0" y="40" width="520" height="30" rx="12" fill="var(--accent)" stroke="var(--ink)" strokeWidth="8" />
				<path d="M40 70 V180 M480 70 V180" stroke="var(--ink)" strokeWidth="14" strokeLinecap="round" />
				<path d="M120 40 C140 -10 260 -10 280 40 Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="6" />
				<path d="M140 40 C150 10 250 10 260 40" fill="none" stroke="var(--primary)" strokeWidth="6" />
				<g transform="rotate(-20 400 20)">
					<rect x="330" y="8" width="130" height="14" rx="5" fill="var(--primary)" stroke="var(--ink)" strokeWidth="5" />
					<path d="M330 8 l-26 7 l26 7 z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="5" />
				</g>
			</g>
			<g transform="translate(860 590)">
				<rect x="0" y="30" width="360" height="26" rx="10" fill="var(--primary)" stroke="var(--ink)" strokeWidth="8" />
				<path d="M30 56 V150 M330 56 V150" stroke="var(--ink)" strokeWidth="12" strokeLinecap="round" />
				<rect x="150" y="0" width="70" height="30" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="5" />
				<path d="M185 0 V30" stroke="var(--line)" strokeWidth="4" />
			</g>
			{/* tanaman */}
			<g transform="translate(60 610)">
				<path d="M20 80 H110 L98 170 H32 Z" fill="var(--primary)" stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round" />
				<path d="M65 80 C20 40 20 0 40 -30 C60 0 70 30 65 80 M65 80 C100 40 110 10 98 -22 C70 0 60 40 65 80" fill="var(--chart-3)" stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round" />
			</g>
		</svg>
	);
}
