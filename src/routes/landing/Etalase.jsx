/** Etalase kelas: tab jenjang, kartu foto + harga, tombol pilih yang menambah ke rencana belajar. */
import { useState } from 'react';
import { Check, Plus, Clock3 } from 'lucide-react';
import { t, tm } from '../../lib/i18n/index.js';
import { base } from './shared.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { plan, usePlan } from '../../lib/stores/plan.js';

export const ITEMS = [
	{ id: 'calis', tab: 'sd', photo: '06', price: 245000, pos: '60% 50%' },
	{ id: 'sdreg', tab: 'sd', photo: '02', price: 295000, pos: '40% 40%' },
	{ id: 'sdujian', tab: 'sd', photo: '03', price: 395000, pos: '50% 60%' },
	{ id: 'smpreg', tab: 'smp', photo: '09', price: 365000, pos: '50% 35%' },
	{ id: 'smpeng', tab: 'smp', photo: '01', price: 335000, pos: '35% 50%' },
	{ id: 'smpsma', tab: 'smp', photo: '10', price: 495000, pos: '50% 30%' },
	{ id: 'smautbk', tab: 'sma', photo: '08', price: 695000, pos: '50% 30%' },
	{ id: 'smamat', tab: 'sma', photo: '01', price: 465000, pos: '85% 50%' },
	{ id: 'smapriv', tab: 'sma', photo: '10', price: 175000, pos: '50% 70%', perSession: true }
];
const TABS = ['sd', 'smp', 'sma'];

export default function Etalase() {
	const [tab, setTab] = useState('sd');
	const chosen = usePlan();
	const copy = tm('landing.shop.items');
	const tabs = tm('landing.shop.tabs');
	const list = ITEMS.filter((i) => i.tab === tab);

	return (
		<section id="layanan" aria-labelledby="shop-title" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 lg:py-20">
			<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
				<div className="max-w-2xl">
					<h2 id="shop-title" className="text-4xl font-extrabold sm:text-5xl">
						{t('landing.shop.title')}
					</h2>
					<p className="mt-3 text-lg text-fg/80">{t('landing.shop.intro')}</p>
				</div>
				<div role="tablist" aria-label={t('landing.shop.tabsLabel')} className="flex w-full gap-2 lg:w-auto">
					{TABS.map((k) => (
						<button
							key={k}
							type="button"
							role="tab"
							id={`tab-${k}`}
							aria-selected={tab === k}
							aria-controls="shop-panel"
							onClick={() => setTab(k)}
							className={`flex min-w-0 flex-1 flex-col items-start rounded-t-[1.4rem] rounded-b-xl border-2 border-ink px-4 py-2.5 text-left transition lg:min-w-36 lg:flex-none ${
								tab === k ? 'bg-accent text-accent-fg shadow-[3px_4px_0_var(--ink)]' : 'bg-surface text-fg hover:bg-surface-2'
							}`}
						>
							<span className="num-retro text-2xl leading-none">{tabs[k].name}</span>
							<span className="mt-1 truncate text-xs font-semibold opacity-80">{tabs[k].range}</span>
						</button>
					))}
				</div>
			</div>

			<div id="shop-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
				{list.map((it, idx) => {
					const c = copy[it.id];
					const on = chosen.includes(it.id);
					return (
						<article key={it.id} className={`retro-card flex min-w-0 flex-col overflow-hidden ${idx === 0 ? 'md:-rotate-[0.6deg]' : idx === 2 ? 'md:rotate-[0.6deg]' : ''}`}>
							<div className="photo-frame relative aspect-[4/3] overflow-hidden border-b-2 border-ink">
								<img
									src={`${base}/photos/foto-${it.photo}.webp`}
									srcSet={`${base}/photos/foto-${it.photo}-800.webp 800w, ${base}/photos/foto-${it.photo}.webp 1280w`}
									sizes="(min-width: 768px) 30vw, 92vw"
									width="1280"
									height="853"
									alt={c.alt}
									loading="lazy"
									decoding="async"
									className="size-full object-cover"
									style={{ objectPosition: it.pos }}
								/>
							</div>
							<div className="flex flex-1 flex-col p-5">
								<h3 className="text-2xl leading-tight font-extrabold">{c.name}</h3>
								<p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-muted">
									<Clock3 className="size-4 shrink-0" aria-hidden="true" />
									{c.meta}
								</p>
								<p className="mt-3 flex-1 text-sm text-fg/80">{c.text}</p>
								<div className="mt-5 flex items-end gap-2">
									<span className="shrink-0 text-xs font-semibold text-muted">{t(it.perSession ? 'landing.shop.perSession' : 'landing.shop.perMonth')}</span>
									<span className="mb-1 min-w-4 flex-1 border-b-[3px] border-dotted border-line" aria-hidden="true"></span>
									<span className="num-retro text-xl whitespace-nowrap lg:text-2xl text-primary">{formatRupiah(it.price)}</span>
								</div>
								<button
									type="button"
									aria-pressed={on}
									onClick={() => plan.toggle(it.id)}
									className={`mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-full border-2 border-ink text-sm font-bold transition ${
										on ? 'bg-primary text-primary-fg' : 'bg-surface text-fg hover:bg-accent hover:text-accent-fg'
									}`}
								>
									{on ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
									{t(on ? 'landing.shop.chosen' : 'landing.shop.choose')}
								</button>
							</div>
						</article>
					);
				})}
			</div>
			<p className="mt-6 text-sm text-muted">{t('landing.shop.note')}</p>
		</section>
	);
}
