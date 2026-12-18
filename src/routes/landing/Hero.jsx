/** Hero etalase: kanopi bergaris, judul, dan jendela etalase berisi buku 3D di atas podium. */
import { Clock, MapPin } from 'lucide-react';
import ThreeCanvas from '../../lib/three/ThreeCanvas.jsx';
import Button from '../../lib/components/Button.jsx';
import { Awning, BookArt } from '../../lib/art/index.jsx';
import { t } from '../../lib/i18n/index.js';

const loadScene = () => import('../../lib/three/scenes/hero.js');

/** @param {{ onBook: () => void }} props */
export default function Hero({ onBook }) {
	return (
		<section aria-labelledby="hero-title" className="dotgrid relative overflow-hidden border-b-2 border-ink">
			<Awning className="block h-8 w-full sm:h-12" />
			<div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-8 pb-12 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-8 lg:pt-12 lg:pb-16">
				<div>
					<p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-muted">
						<MapPin className="size-4 text-primary" aria-hidden="true" />
						{t('landing.hero.where')}
					</p>
					<h1 id="hero-title" className="text-[2.5rem] leading-[1.02] font-extrabold text-fg sm:text-6xl lg:text-[3rem] xl:text-[3.5rem]">
						{t('landing.hero.title')}
					</h1>
					<p className="mt-5 max-w-xl text-lg leading-relaxed text-fg/85">{t('landing.hero.text')}</p>
					<div className="mt-7 flex flex-wrap gap-3">
						<Button size="lg" onClick={onBook}>
							{t('landing.hero.ctaBook')}
						</Button>
						<Button size="lg" variant="outline" href="#layanan">
							{t('landing.hero.ctaPrice')}
						</Button>
					</div>
					<p className="mt-6 flex items-center gap-2 text-sm text-muted">
						<Clock className="size-4 shrink-0 text-primary" aria-hidden="true" />
						{t('landing.hero.hours')}
					</p>
				</div>

				<div>
					<div className="retro-shadow relative overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-[linear-gradient(180deg,var(--surface)_0%,var(--surface-2)_100%)]">
						<div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-primary px-4 py-2 text-primary-fg">
							<span className="font-display text-sm font-extrabold tracking-wide sm:text-base">{t('landing.hero.sign')}</span>
							<span className="text-xs font-semibold sm:text-sm">{t('landing.hero.since')}</span>
						</div>
						<div className="relative">
							<div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-accent/30 to-transparent" aria-hidden="true"></div>
							<ThreeCanvas load={loadScene} label={t('landing.hero.visualLabel')} className="aspect-[4/3] w-full sm:aspect-[16/11]" fallback={<BookArt className="mx-auto h-full w-full max-w-md p-4" />} />
						</div>
						<p className="border-t-2 border-ink bg-surface px-4 py-2.5 text-center text-xs font-semibold text-muted sm:text-sm">{t('landing.hero.plaque')}</p>
					</div>
				</div>
			</div>
		</section>
	);
}
