/** Ulasan orang tua dan siswa: catatan tulisan tangan di strip geser, bergulir pelan sendiri (berhenti saat disentuh/disorot atau reduced motion). */
import { useEffect, useRef } from 'react';
import { t, tm } from '../../lib/i18n/index.js';

const TONES = ['bg-accent/30', 'bg-surface', 'bg-primary-soft', 'bg-surface-2'];
const TILT = ['-rotate-1', 'rotate-1', 'rotate-0', '-rotate-[0.5deg]', 'rotate-[1.2deg]'];

export default function Reviews() {
	const items = tm('landing.reviews.items');
	const ref = useRef(/** @type {HTMLDivElement | null} */ (null));

	useEffect(() => {
		const el = ref.current;
		if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let paused = false;
		let dir = 1;
		const stop = () => {
			paused = true;
		};
		const go = () => {
			paused = false;
		};
		el.addEventListener('pointerenter', stop);
		el.addEventListener('pointerleave', go);
		el.addEventListener('focusin', stop);
		el.addEventListener('focusout', go);
		el.addEventListener('touchstart', stop, { passive: true });
		el.addEventListener('touchend', () => setTimeout(go, 4000), { passive: true });
		const timer = setInterval(() => {
			if (paused || document.hidden) return;
			const max = el.scrollWidth - el.clientWidth;
			if (el.scrollLeft >= max - 1) dir = -1;
			else if (el.scrollLeft <= 0) dir = 1;
			el.scrollLeft += dir * 1;
		}, 30);
		return () => clearInterval(timer);
	}, []);

	return (
		<section id="ulasan" aria-labelledby="rev-title" className="scroll-mt-20 py-14 lg:py-20">
			<div className="mx-auto max-w-7xl px-4 sm:px-6">
				<h2 id="rev-title" className="max-w-3xl text-4xl font-extrabold sm:text-5xl">
					{t('landing.reviews.title')}
				</h2>
			</div>
			<div ref={ref} className="relative mt-10 flex snap-x gap-5 overflow-x-auto px-4 py-5 sm:px-6" tabIndex={0} aria-label={t('landing.reviews.label')}>
				{items.map((r, i) => (
					<figure key={r.name} className={`relative w-72 shrink-0 snap-start rounded-2xl border-2 border-ink p-5 sm:w-80 ${TONES[i % TONES.length]} ${TILT[i % TILT.length]}`}>
						<span className="absolute -top-3 left-6 h-5 w-16 -rotate-3 rounded-sm bg-accent/80" aria-hidden="true"></span>
						<blockquote className="font-display text-lg leading-snug font-semibold text-fg">{r.quote}</blockquote>
						<figcaption className="mt-4 text-sm">
							<span className="block font-bold text-fg">{r.name}</span>
							<span className="block text-fg/80">{r.who}</span>
						</figcaption>
					</figure>
				))}
			</div>
		</section>
	);
}
