/** Galeri suasana belajar: grid asimetris + cerita singkat. */
import { base } from './shared.js';
import { t, tm } from '../../lib/i18n/index.js';

const SHOTS = [
	{ id: 'g1', n: '01', cls: 'col-span-2 row-span-2 md:col-span-3', pos: '30% 50%' },
	{ id: 'g2', n: '03', cls: 'col-span-2 md:col-span-3', pos: '50% 62%' },
	{ id: 'g3', n: '06', cls: 'md:col-span-2', pos: '55% 50%' },
	{ id: 'g4', n: '09', cls: 'md:col-span-1', pos: '50% 30%' },
	{ id: 'g5', n: '08', cls: 'row-span-2 md:col-span-2', pos: '50% 35%' },
	{ id: 'g6', n: '02', cls: 'row-span-2 md:col-span-2', pos: '22% 50%' },
	{ id: 'g7', n: '10', cls: 'col-span-2 row-span-1 md:col-span-2 md:row-span-2', pos: '50% 22%' }
];

export default function Gallery() {
	const cap = tm('landing.gallery.items');
	return (
		<section id="galeri" aria-labelledby="gal-title" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:py-24">
			<div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
				<div className="lg:col-span-4">
					<h2 id="gal-title" className="text-4xl leading-tight font-extrabold sm:text-5xl">
						{t('landing.gallery.title')}
					</h2>
					<div className="stripe-rule mt-5 w-40" aria-hidden="true"></div>
					<p className="mt-6 text-base leading-relaxed text-fg/85">{t('landing.gallery.p1')}</p>
					<p className="mt-4 text-base leading-relaxed text-fg/85">{t('landing.gallery.p2')}</p>
					<p className="mt-6 font-display text-lg font-bold text-primary">{t('landing.gallery.sign')}</p>
				</div>
				<div className="grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] md:grid-cols-6 lg:col-span-8">
					{SHOTS.map((s) => (
						<figure key={s.id} className={`photo-frame relative min-h-0 overflow-hidden rounded-[1.4rem] border-2 border-ink ${s.cls}`}>
							<img
								src={`${base}/photos/foto-${s.n}.webp`}
								srcSet={`${base}/photos/foto-${s.n}-800.webp 800w, ${base}/photos/foto-${s.n}.webp 1280w`}
								sizes="(min-width: 1024px) 40vw, 90vw"
								width="1280"
								height="853"
								alt={cap[s.id].alt}
								loading="lazy"
								decoding="async"
								className="size-full object-cover"
								style={{ objectPosition: s.pos }}
							/>
							<figcaption className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full border-2 border-ink bg-surface px-3 py-1 text-xs font-bold text-fg">{cap[s.id].cap}</figcaption>
						</figure>
					))}
				</div>
			</div>
		</section>
	);
}
