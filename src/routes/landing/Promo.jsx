/** Spanduk promo: teks HTML di kiri, foto unggulan sebagai kain berkibar (Three.js) di kanan. */
import { Gift } from 'lucide-react';
import ThreeCanvas from '../../lib/three/ThreeCanvas.jsx';
import Button from '../../lib/components/Button.jsx';
import { base } from './shared.js';
import { t } from '../../lib/i18n/index.js';

const loadScene = () => import('../../lib/three/scenes/banner.js');

/** @param {{ onBook: () => void }} props */
export default function Promo({ onBook }) {
	return (
		<section aria-labelledby="promo-title" className="mx-auto max-w-7xl px-4 sm:px-6">
			<div className="retro-card retro-shadow grid grid-cols-1 items-center gap-6 overflow-hidden bg-primary-soft p-6 sm:p-10 lg:grid-cols-12">
				<div className="lg:col-span-6">
					<span className="grid size-12 place-items-center rounded-full border-2 border-ink bg-accent text-accent-fg">
						<Gift className="size-6" aria-hidden="true" />
					</span>
					<h2 id="promo-title" className="mt-4 text-4xl leading-tight font-extrabold text-primary-soft-fg sm:text-5xl">
						{t('landing.promo.title')}
					</h2>
					<p className="mt-4 max-w-lg text-lg text-fg">{t('landing.promo.text')}</p>
					<div className="mt-6 flex flex-wrap items-center gap-4">
						<Button size="lg" onClick={onBook}>
							{t('landing.promo.cta')}
						</Button>
						<span className="text-sm font-semibold text-fg/80">{t('landing.promo.fine')}</span>
					</div>
				</div>
				<div className="lg:col-span-6">
					<ThreeCanvas
						load={loadScene}
						label={t('landing.promo.bannerLabel')}
						className="aspect-[5/4] w-full"
						fallback={
							<img src={`${base}/photos/foto-02-800.webp`} alt={t('landing.promo.bannerAlt')} width="800" height="534" loading="lazy" decoding="async" className="mx-auto h-full w-full max-w-sm rounded-[var(--radius-card)] border-2 border-ink object-cover" />
						}
					/>
				</div>
			</div>
		</section>
	);
}
