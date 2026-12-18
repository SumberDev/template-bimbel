import { useMemo, useState } from 'react';
import { ArrowRight, Phone, GripVertical } from 'lucide-react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import MiniStat from '../../lib/components/MiniStat.jsx';
import Card from '../../lib/components/Card.jsx';
import Badge from '../../lib/components/Badge.jsx';
import Button from '../../lib/components/Button.jsx';
import Drawer from '../../lib/components/Drawer.jsx';
import DonutChart from '../../lib/charts/DonutChart.jsx';
import { SparkBars, SparkLine, Ring, StackedBars, Heatmap, HBars, SERIES_COLORS } from '../../lib/charts/Viz.jsx';
import { makePipeline, makeStudents, makeTutors, makeHeat, HOME, STAGES, DAYS } from '../../lib/data/bimbel.js';
import { formatRupiah, formatRupiahShort, formatRelative, initials, formatNumber } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { t, i18n } from '../../lib/i18n/index.js';

const pipeline = makePipeline();
const students = makeStudents();
const tutors = makeTutors();
const heat = makeHeat();
const sppTotal = HOME.spp.reduce((s, v) => s + v, 0);
const jenjangCount = ['SD', 'SMP', 'SMA'].map((j) => students.filter((s) => s.jenjang === j && s.status === 'aktif').length);
const topTutors = [...tutors].sort((a, b) => b.hours - a.hours).slice(0, 6);

export default function Dashboard() {
	const [cards, setCards] = useState(pipeline);
	const [open, setOpen] = useState(/** @type {string | null} */ (null));
	const [dragId, setDragId] = useState(/** @type {string | null} */ (null));
	const [overStage, setOverStage] = useState(/** @type {string | null} */ (null));
	const selected = cards.find((c) => c.id === open) ?? null;
	const intl = i18n.intl;

	const byStage = useMemo(() => Object.fromEntries(STAGES.map((s) => [s, cards.filter((c) => c.stage === s)])), [cards]);

	/** @param {string} id @param {string} stage */
	function move(id, stage) {
		setCards((list) => list.map((c) => (c.id === id ? { ...c, stage } : c)));
		toast.success(t('home.moved', { stage: t(`stage.${stage}`) }));
	}
	const nextOf = (stage) => STAGES[STAGES.indexOf(stage) + 1];

	const days = DAYS.map((d) => t(`day.${d}`));
	const hours = ['13', '14', '15', '16', '17', '18', '19', '20'];
	const series = ['SD', 'SMP', 'SMA'].map((j, i) => ({ key: j, label: j, color: SERIES_COLORS[i], values: HOME.attendance[j] }));

	return (
		<>
			<title>{`${t('nav.home')} · ${t('brand.name')}`}</title>
			<PageHeader title={t('nav.home')} />

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<MiniStat label={t('home.signups')} value={String(HOME.signups.reduce((a, b) => a + b, 0))} delta="+18%">
					<SparkBars data={HOME.signups} ariaLabel={t('home.signupsAria')} />
				</MiniStat>
				<MiniStat label={t('home.wait')} value={`1,3 ${t('home.days')}`} delta="-0,3" up={false}>
					<SparkLine data={HOME.wait} ariaLabel={t('home.waitAria')} color="var(--chart-3)" />
				</MiniStat>
				<MiniStat label={t('home.target')} value={`${HOME.activeNow}/${HOME.activeTarget}`} delta="+9">
					<div className="flex items-center gap-3">
						<Ring value={HOME.activeNow} max={HOME.activeTarget} label={`${Math.round((HOME.activeNow / HOME.activeTarget) * 100)}%`} ariaLabel={t('home.targetAria')} size={72} />
						<span className="text-xs font-semibold text-muted">{t('home.studentsShort')}</span>
					</div>
				</MiniStat>
				<MiniStat label={t('home.sppIn')} value={formatRupiahShort(sppTotal, intl)} delta="+12%" tone="accent">
					<SparkLine data={HOME.spp} area ariaLabel={t('home.sppAria')} color="var(--primary)" />
				</MiniStat>
			</div>

			<section id="papan" className="mt-8 scroll-mt-24" aria-labelledby="board-title">
				<div className="mb-3 flex items-center justify-between gap-3">
					<h2 id="board-title" className="text-xl font-extrabold">
						{t('home.board')}
					</h2>
					<Badge tone="neutral">{t('home.cardsCount', { n: cards.length })}</Badge>
				</div>
				<div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
					{STAGES.map((stage) => {
						const list = byStage[stage];
						const total = list.reduce((s, c) => s + c.fee, 0);
						return (
							<div
								key={stage}
								role="group"
								aria-label={t(`stage.${stage}`)}
								onDragOver={(e) => {
									e.preventDefault();
									setOverStage(stage);
								}}
								onDragLeave={() => setOverStage(null)}
								onDrop={() => {
									if (dragId) move(dragId, stage);
									setDragId(null);
									setOverStage(null);
								}}
								className={`min-w-[15.5rem] flex-1 snap-start rounded-[var(--radius-card)] border-2 p-3 transition ${overStage === stage ? 'border-primary bg-primary-soft' : 'border-line bg-surface-2'}`}
							>
								<div className="mb-3 flex items-center justify-between gap-2 px-1">
									<h3 className="flex items-center gap-2 text-base font-bold">
										<span className="size-2.5 rounded-full" style={{ background: SERIES_COLORS[STAGES.indexOf(stage)] }}></span>
										{t(`stage.${stage}`)}
									</h3>
									<span className="num-retro text-lg text-muted">{list.length}</span>
								</div>
								<p className="mb-3 px-1 text-xs font-semibold text-muted tabular-nums">{formatRupiah(total)}</p>
								<ul className="grid grid-cols-1 gap-2.5">
									{list.length === 0 && <li className="rounded-2xl border-2 border-dashed border-line px-3 py-6 text-center text-sm text-muted">{t('home.emptyStage')}</li>}
									{list.map((c) => (
										<li
											key={c.id}
											draggable
											onDragStart={() => setDragId(c.id)}
											onDragEnd={() => {
												setDragId(null);
												setOverStage(null);
											}}
											className={`rounded-2xl border-2 border-line bg-surface p-3 ${dragId === c.id ? 'opacity-50' : ''}`}
										>
											<button type="button" className="flex w-full min-w-0 items-start gap-2.5 text-left" onClick={() => setOpen(c.id)}>
												<span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-extrabold text-accent-fg">{initials(c.name)}</span>
												<span className="min-w-0 flex-1">
													<span className="block truncate text-sm font-bold text-fg">{c.name}</span>
													<span className="block truncate text-xs text-muted">{`${c.jenjang} ${c.grade} · ${c.program}`}</span>
													<span className="mt-1 block text-xs text-muted">{formatRelative(c.when, intl)}</span>
												</span>
												<GripVertical className="mt-1 hidden size-4 shrink-0 text-muted/60 lg:block" aria-hidden="true" />
											</button>
											{nextOf(stage) && (
												<button
													type="button"
													className="mt-2 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full border-2 border-line text-xs font-semibold text-fg hover:bg-surface-2"
													onClick={() => move(c.id, nextOf(stage))}
												>
													{t('home.moveTo', { stage: t(`stage.${nextOf(stage)}`) })}
													<ArrowRight className="size-3.5" aria-hidden="true" />
												</button>
											)}
										</li>
									))}
								</ul>
							</div>
						);
					})}
				</div>
			</section>

			<div id="tren" className="mt-8 grid scroll-mt-24 grid-cols-1 gap-4 lg:grid-cols-3">
				<Card title={t('home.attendance')} className="lg:col-span-2" actions={<Badge tone="neutral">{t('home.thisWeek')}</Badge>}>
					<StackedBars labels={days} series={series} unit={t('home.studentsShort')} ariaLabel={t('home.attendanceAria')} />
				</Card>
				<Card title={t('home.mix')}>
					<DonutChart
						data={['SD', 'SMP', 'SMA'].map((j, i) => ({ label: j, value: jenjangCount[i] }))}
						centerValue={formatNumber(jenjangCount.reduce((a, b) => a + b, 0), intl)}
						centerLabel={t('home.studentsShort')}
						ariaLabel={t('home.mixAria')}
					/>
				</Card>
			</div>

			<div id="jam" className="mt-4 grid scroll-mt-24 grid-cols-1 gap-4 lg:grid-cols-3">
				<Card title={t('home.peak')} className="lg:col-span-2" actions={<Badge tone="neutral">{t('home.roomUse')}</Badge>}>
					<Heatmap rows={days} cols={hours} values={heat} ariaLabel={t('home.peakAria')} />
				</Card>
				<Card title={t('home.topTutors')} actions={<Badge tone="neutral">{t('home.hoursUnit')}</Badge>}>
					<HBars data={topTutors.map((x) => ({ label: x.name, value: x.hours, text: String(x.hours) }))} ariaLabel={t('home.topTutorsAria')} color="var(--accent)" />
				</Card>
			</div>

			<Drawer
				open={!!selected}
				onClose={() => setOpen(null)}
				title={selected?.name ?? ''}
				footer={
					selected && nextOf(selected.stage) ? (
						<Button
							onClick={() => {
								move(selected.id, nextOf(selected.stage));
								setOpen(null);
							}}
						>
							{t('home.moveTo', { stage: t(`stage.${nextOf(selected.stage)}`) })}
						</Button>
					) : (
						<Button variant="outline" onClick={() => setOpen(null)}>
							{t('action.close')}
						</Button>
					)
				}
			>
				{selected && (
					<dl className="grid grid-cols-1 gap-4 text-sm">
						{[
							[t('board.stage'), <Badge key="s" tone="primary">{t(`stage.${selected.stage}`)}</Badge>],
							[t('board.level'), `${selected.jenjang} ${t('board.grade')} ${selected.grade}`],
							[t('board.program'), selected.program],
							[t('board.fee'), formatRupiah(selected.fee)],
							[t('board.parent'), selected.parent],
							[t('board.phone'), <span key="p" className="inline-flex items-center gap-1.5"><Phone className="size-3.5" aria-hidden="true" />{selected.phone}</span>],
							[t('board.registered'), formatRelative(selected.when, intl)]
						].map(([k, v]) => (
							<div key={k} className="flex items-center justify-between gap-4 border-b-2 border-line pb-3">
								<dt className="text-muted">{k}</dt>
								<dd className="text-right font-semibold text-fg">{v}</dd>
							</div>
						))}
					</dl>
				)}
			</Drawer>
		</>
	);
}
