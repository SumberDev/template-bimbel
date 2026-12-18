import { useState } from 'react';
import { ClipboardPlus, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import Card from '../../lib/components/Card.jsx';
import DataTable from '../../lib/components/DataTable.jsx';
import Badge from '../../lib/components/Badge.jsx';
import Button from '../../lib/components/Button.jsx';
import Modal from '../../lib/components/Modal.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import MiniStat from '../../lib/components/MiniStat.jsx';
import RowActions from '../../lib/components/RowActions.jsx';
import ConfirmDelete from '../../lib/components/ConfirmDelete.jsx';
import { SparkLine, Ring, HBars, MultiLine, SERIES_COLORS } from '../../lib/charts/Viz.jsx';
import { makeTryouts, makeStudents, SCORE_TREND, TREND_MONTHS, TRYOUT_NAMES, JENJANG } from '../../lib/data/bimbel.js';
import { REF_DATE } from '../../lib/data/dummy.js';
import { formatDate } from '../../lib/utils/format.js';
import { useCrud, useFilterParam } from '../../lib/utils/useCrud.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const initial = makeTryouts(60, 404);
const studentNames = makeStudents().filter((s) => s.status === 'aktif').map((s) => s.name);
const empty = () => ({ student: studentNames[0], jenjang: 'SMA', tryout: TRYOUT_NAMES[5], score: '', prev: '' });

export default function Tryout() {
	const { rows, add, update, remove } = useCrud(initial, 'TO');
	const [jenjang, setJenjang] = useFilterParam('jenjang');
	const [top, setTop] = useFilterParam('top');
	const [modal, setModal] = useState(/** @type {null | { id: string | null }} */ (null));
	const [del, setDel] = useState(/** @type {any} */ (null));
	const [form, setForm] = useState(empty);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const intl = i18n.intl;
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

	const shown = rows.filter((r) => (!jenjang || r.jenjang === jenjang) && (!top || r.rank <= 3));
	const avg = Math.round(rows.reduce((s, r) => s + r.score, 0) / rows.length);
	const improved = rows.filter((r) => r.delta > 0).length;
	const best = [...rows].sort((a, b) => b.score - a.score).slice(0, 4);

	const columns = [
		{ key: 'rank', label: t('tryout.col.rank'), sortable: true },
		{ key: 'student', label: t('tryout.col.student'), sortable: true },
		{ key: 'tryout', label: t('tryout.col.name'), hideBelow: 'lg' },
		{ key: 'date', label: t('tryout.col.date'), sortable: true, hideBelow: 'md' },
		{ key: 'score', label: t('tryout.col.score'), sortable: true, align: 'right' },
		{ key: 'delta', label: t('tryout.col.delta'), sortable: true, align: 'right', hideBelow: 'sm' }
	];

	function openNew() {
		setForm(empty());
		setErrors({});
		setModal({ id: null });
	}
	function openEdit(r) {
		setForm({ student: r.student, jenjang: r.jenjang, tryout: r.tryout, score: String(r.score), prev: String(r.prev) });
		setErrors({});
		setModal({ id: r.id });
	}
	function save(e) {
		e.preventDefault();
		const next = {};
		const sc = Number(form.score);
		const pv = Number(form.prev);
		if (form.score === '' || !(sc >= 0 && sc <= 100)) next.score = t('validation.score');
		if (form.prev === '' || !(pv >= 0 && pv <= 100)) next.prev = t('validation.score');
		setErrors(next);
		if (Object.keys(next).length) return;
		const data = { student: form.student, jenjang: form.jenjang, tryout: form.tryout, score: sc, prev: pv, delta: sc - pv };
		if (modal?.id) {
			update(modal.id, data);
			toast.success(t('toast.updated'));
		} else {
			add({ ...data, date: REF_DATE.toISOString(), rank: rows.length + 1 });
			toast.success(t('toast.created'));
		}
		setModal(null);
	}

	function cell(row, col) {
		switch (col.key) {
			case 'rank':
				return <span className={`num-retro text-base ${row.rank <= 3 ? 'text-primary' : 'text-muted'}`}>{`#${row.rank}`}</span>;
			case 'student':
				return (
					<div className="min-w-0">
						<p className="truncate font-semibold text-fg">{row.student}</p>
						<p className="truncate text-xs text-muted">{`${row.jenjang} · ${row.id}`}</p>
					</div>
				);
			case 'date':
				return <span className="whitespace-nowrap">{formatDate(row.date, 'medium', intl)}</span>;
			case 'score':
				return <span className="num-retro text-base">{row.score}</span>;
			case 'delta':
				return (
					<span className={`inline-flex items-center gap-1 font-semibold tabular-nums ${row.delta > 0 ? 'text-emerald-700 dark:text-emerald-400' : row.delta < 0 ? 'text-red-700 dark:text-red-400' : 'text-muted'}`}>
						{row.delta > 0 ? <TrendingUp className="size-3.5" aria-hidden="true" /> : row.delta < 0 ? <TrendingDown className="size-3.5" aria-hidden="true" /> : <Minus className="size-3.5" aria-hidden="true" />}
						{row.delta > 0 ? `+${row.delta}` : row.delta}
					</span>
				);
			default:
				return row[col.key];
		}
	}

	return (
		<>
			<title>{`${t('nav.tryout')} · ${t('brand.name')}`}</title>
			<PageHeader
				title={t('nav.tryout')}
				actions={
					<Button data-testid="open-modal" onClick={openNew}>
						<ClipboardPlus className="size-4" aria-hidden="true" />
						{t('tryout.add')}
					</Button>
				}
			/>

			<div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<MiniStat label={t('tryout.avg')} value={String(avg)} delta="+3,1">
					<SparkLine data={[66, 67, 69, 68, 71, 73]} area ariaLabel={t('tryout.avgAria')} />
				</MiniStat>
				<MiniStat label={t('tryout.improved')} value={`${improved}/${rows.length}`}>
					<div className="flex items-center gap-3">
						<Ring value={improved} max={rows.length} label={`${Math.round((improved / rows.length) * 100)}%`} ariaLabel={t('tryout.improvedAria')} size={64} />
						<span className="text-xs font-semibold text-muted">{t('tryout.improvedHint')}</span>
					</div>
				</MiniStat>
				<MiniStat label={t('tryout.best')} value={String(best[0].score)} tone="accent">
					<p className="truncate text-sm font-semibold text-fg">{best[0].student}</p>
				</MiniStat>
				<MiniStat label={t('tryout.top4')} value="">
					<HBars data={best.map((b) => ({ label: b.student.split(' ')[0], value: b.score, text: String(b.score) }))} ariaLabel={t('tryout.top4Aria')} color="var(--chart-3)" />
				</MiniStat>
			</div>

			<Card title={t('tryout.progress')} className="mb-5">
				<MultiLine labels={TREND_MONTHS} min={50} max={90} ariaLabel={t('tryout.progressAria')} series={JENJANG.map((j, i) => ({ key: j, label: j, color: SERIES_COLORS[i], values: SCORE_TREND[j] }))} />
			</Card>

			<Card padded={false} className="p-4 sm:p-5">
				<DataTable
					rows={shown}
					columns={columns}
					searchKeys={['student', 'tryout', 'id']}
					searchPlaceholder={t('tryout.search')}
					cell={cell}
					toolbar={
						<>
							<Select aria-label={t('students.col.level')} value={jenjang} onChange={(e) => setJenjang(e.target.value)} options={[{ value: '', label: t('students.allLevels') }, ...JENJANG.map((j) => ({ value: j, label: j }))]} />
							<Select aria-label={t('tryout.col.rank')} value={top} onChange={(e) => setTop(e.target.value)} options={[{ value: '', label: t('tryout.allRanks') }, { value: '1', label: t('tryout.top3') }]} />
						</>
					}
					actions={(r) => <RowActions onEdit={() => openEdit(r)} onDelete={() => setDel(r)} />}
				/>
			</Card>

			<Modal
				open={!!modal}
				onClose={() => setModal(null)}
				title={modal?.id ? t('tryout.edit') : t('tryout.add')}
				footer={
					<>
						<Button variant="outline" onClick={() => setModal(null)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="tryout-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="tryout-form" className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={save} noValidate>
					<Select className="sm:col-span-2" label={t('tryout.col.student')} options={studentNames.map((n) => ({ value: n, label: n }))} {...field('student')} />
					<Select label={t('students.col.level')} options={JENJANG.map((j) => ({ value: j, label: j }))} {...field('jenjang')} />
					<Select label={t('tryout.col.name')} options={TRYOUT_NAMES.map((n) => ({ value: n, label: n }))} {...field('tryout')} />
					<Input label={t('tryout.col.score')} type="number" min="0" max="100" required error={errors.score} {...field('score')} />
					<Input label={t('tryout.prev')} type="number" min="0" max="100" required error={errors.prev} {...field('prev')} />
				</form>
			</Modal>

			<ConfirmDelete
				item={del?.student ?? null}
				onCancel={() => setDel(null)}
				onConfirm={() => {
					remove(del.id);
					setDel(null);
					toast.success(t('toast.deleted'));
				}}
			/>
		</>
	);
}
