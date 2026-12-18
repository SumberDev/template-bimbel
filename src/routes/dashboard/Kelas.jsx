import { useState } from 'react';
import { CalendarPlus, Clock, DoorOpen } from 'lucide-react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import Card from '../../lib/components/Card.jsx';
import DataTable from '../../lib/components/DataTable.jsx';
import Badge from '../../lib/components/Badge.jsx';
import Button from '../../lib/components/Button.jsx';
import Modal from '../../lib/components/Modal.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Tabs from '../../lib/components/Tabs.jsx';
import MiniStat from '../../lib/components/MiniStat.jsx';
import RowActions from '../../lib/components/RowActions.jsx';
import ConfirmDelete from '../../lib/components/ConfirmDelete.jsx';
import { Ring, SparkBars, HBars } from '../../lib/charts/Viz.jsx';
import { makeClasses, makeTutors, JENJANG, DAYS, ROOMS, MAPEL } from '../../lib/data/bimbel.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { useCrud, useFilterParam } from '../../lib/utils/useCrud.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';

const initial = makeClasses(30, 303);
const tutorNames = makeTutors().map((x) => x.name);
const allMapel = [...new Set(Object.values(MAPEL).flat())];
const pad = (n) => `${String(n).padStart(2, '0')}.00`;
const empty = () => ({ mapel: allMapel[1], jenjang: 'SMP', day: 'sen', start: '15', room: ROOMS[0], tutor: tutorNames[0], enrolled: '0' });

export default function Kelas() {
	const { rows, add, update, remove } = useCrud(initial, 'KL', 3);
	const [grup, setGrup] = useFilterParam('grup');
	const [view, setView] = useState('week');
	const [modal, setModal] = useState(/** @type {null | { id: string | null }} */ (null));
	const [del, setDel] = useState(/** @type {any} */ (null));
	const [form, setForm] = useState(empty);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

	const shown = rows.filter((r) => (!grup ? true : grup === 'penuh' ? r.full === 'penuh' : r.grup === grup));
	const seats = rows.reduce((s, r) => s + r.enrolled, 0);
	const cap = rows.reduce((s, r) => s + r.capacity, 0);
	const fullCount = rows.filter((r) => r.full === 'penuh').length;
	const perDay = DAYS.map((d) => rows.filter((r) => r.day === d).length);
	const perRoom = ROOMS.map((room) => ({ label: room.replace('Ruang ', ''), value: rows.filter((r) => r.room === room).length })).sort((a, b) => b.value - a.value);

	const columns = [
		{ key: 'name', label: t('classes.col.name'), sortable: true },
		{ key: 'jenjang', label: t('classes.col.level'), sortable: true, hideBelow: 'sm' },
		{ key: 'day', label: t('classes.col.schedule'), sortable: true },
		{ key: 'room', label: t('classes.col.room'), hideBelow: 'md' },
		{ key: 'tutor', label: t('classes.col.tutor'), hideBelow: 'lg' },
		{ key: 'enrolled', label: t('classes.col.seats'), sortable: true, align: 'right' },
		{ key: 'full', label: t('classes.col.status'), hideBelow: 'sm' }
	];

	function openNew() {
		setForm(empty());
		setErrors({});
		setModal({ id: null });
	}
	function openEdit(r) {
		setForm({ mapel: r.mapel, jenjang: r.jenjang, day: r.day, start: String(r.start), room: r.room, tutor: r.tutor, enrolled: String(r.enrolled) });
		setErrors({});
		setModal({ id: r.id });
	}
	function save(e) {
		e.preventDefault();
		const next = {};
		const n = Number(form.enrolled);
		if (!Number.isInteger(n) || n < 0 || n > 8) next.enrolled = t('validation.seats');
		const clash = rows.find((r) => r.id !== modal?.id && r.day === form.day && r.room === form.room && r.start === Number(form.start));
		if (clash) next.room = t('classes.clash', { name: clash.name });
		setErrors(next);
		if (Object.keys(next).length) return;
		const start = Number(form.start);
		const grupOf = /Matematika|Fisika|Calistung/.test(form.mapel) ? 'mat' : /Inggris|Indonesia/.test(form.mapel) ? 'bhs' : 'ipa';
		const data = { ...form, start, end: start + 1, enrolled: n, grup: grupOf, full: n >= 8 ? 'penuh' : 'buka' };
		if (modal?.id) {
			update(modal.id, data);
			toast.success(t('toast.updated'));
		} else {
			add({ ...data, name: `${form.mapel} ${String.fromCharCode(65 + (rows.length % 4))}`, capacity: 8 });
			toast.success(t('toast.created'));
		}
		setModal(null);
	}

	function cell(row, col) {
		switch (col.key) {
			case 'name':
				return (
					<div className="min-w-0">
						<p className="truncate font-semibold text-fg">{row.name}</p>
						<p className="truncate text-xs text-muted">{`${row.id} · ${row.jenjang}`}</p>
					</div>
				);
			case 'day':
				return <span className="whitespace-nowrap tabular-nums">{`${t(`day.${row.day}`)} ${pad(row.start)}`}</span>;
			case 'enrolled':
				return <span className="tabular-nums">{`${row.enrolled}/${row.capacity}`}</span>;
			case 'full':
				return <Badge tone={STATUS_TONE[row.full]}>{t(`status.${row.full}`)}</Badge>;
			default:
				return row[col.key];
		}
	}

	return (
		<>
			<title>{`${t('nav.classes')} · ${t('brand.name')}`}</title>
			<PageHeader
				title={t('nav.classes')}
				actions={
					<>
						<Tabs ariaLabel={t('classes.view')} value={view} onChange={setView} items={[{ value: 'week', label: t('classes.week') }, { value: 'list', label: t('classes.list') }]} />
						<Button data-testid="open-modal" onClick={openNew}>
							<CalendarPlus className="size-4" aria-hidden="true" />
							{t('classes.add')}
						</Button>
					</>
				}
			/>

			<div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<MiniStat label={t('classes.occupancy')} value={`${Math.round((seats / cap) * 100)}%`}>
					<div className="flex items-center gap-3">
						<Ring value={seats} max={cap} label={`${seats}`} ariaLabel={t('classes.occupancyAria')} size={64} />
						<span className="text-xs font-semibold text-muted">{`${seats}/${cap} ${t('classes.seatsUnit')}`}</span>
					</div>
				</MiniStat>
				<MiniStat label={t('classes.full')} value={String(fullCount)} delta="+2" good={false}>
					<SparkBars data={[2, 3, 3, 4, 5, 5, fullCount]} ariaLabel={t('classes.fullAria')} color="var(--accent)" />
				</MiniStat>
				<MiniStat label={t('classes.perDay')} value={String(rows.length)}>
					<SparkBars data={perDay} ariaLabel={t('classes.perDayAria')} />
				</MiniStat>
				<MiniStat label={t('classes.rooms')} value={String(ROOMS.length)}>
					<HBars data={perRoom.slice(0, 3).map((x) => ({ ...x, text: String(x.value) }))} ariaLabel={t('classes.roomsAria')} color="var(--chart-3)" />
				</MiniStat>
			</div>

			{view === 'week' ? (
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
					{DAYS.map((d) => {
						const list = shown.filter((r) => r.day === d).sort((a, b) => a.start - b.start);
						return (
							<section key={d} aria-label={t(`day.${d}`)} className="min-w-0 rounded-[var(--radius-card)] border-2 border-line bg-surface-2 p-3">
								<h2 className="mb-2.5 flex items-center justify-between px-1 text-base font-extrabold">
									{t(`dayLong.${d}`)}
									<span className="num-retro text-sm text-muted">{list.length}</span>
								</h2>
								<ul className="grid grid-cols-1 gap-2">
									{list.length === 0 && <li className="rounded-2xl border-2 border-dashed border-line px-3 py-5 text-center text-sm text-muted">{t('classes.noClass')}</li>}
									{list.map((r) => (
										<li key={r.id}>
											<button type="button" onClick={() => openEdit(r)} className="block w-full min-w-0 rounded-2xl border-2 border-line bg-surface p-3 text-left transition hover:border-primary">
												<span className="flex items-center justify-between gap-2">
													<span className="inline-flex items-center gap-1 text-xs font-bold text-primary tabular-nums">
														<Clock className="size-3.5" aria-hidden="true" />
														{`${pad(r.start)}-${pad(r.end)}`}
													</span>
													<span className={`text-xs font-bold tabular-nums ${r.full === 'penuh' ? 'text-red-700 dark:text-red-400' : 'text-muted'}`}>{`${r.enrolled}/${r.capacity}`}</span>
												</span>
												<span className="mt-1 block truncate text-sm font-bold text-fg">{r.name}</span>
												<span className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted">
													<DoorOpen className="size-3.5 shrink-0" aria-hidden="true" />
													{`${r.room.replace('Ruang ', '')} · ${r.tutor.split(' ')[0]}`}
												</span>
											</button>
										</li>
									))}
								</ul>
							</section>
						);
					})}
				</div>
			) : (
				<Card padded={false} className="p-4 sm:p-5">
					<DataTable
						rows={shown}
						columns={columns}
						searchKeys={['name', 'tutor', 'room', 'mapel']}
						searchPlaceholder={t('classes.search')}
						cell={cell}
						toolbar={
							<Select
								aria-label={t('classes.group')}
								value={grup}
								onChange={(e) => setGrup(e.target.value)}
								options={[{ value: '', label: t('classes.allGroups') }, ...['mat', 'bhs', 'ipa', 'penuh'].map((g) => ({ value: g, label: t(`group.${g}`) }))]}
							/>
						}
						actions={(r) => <RowActions onEdit={() => openEdit(r)} onDelete={() => setDel(r)} />}
					/>
				</Card>
			)}

			<Modal
				open={!!modal}
				onClose={() => setModal(null)}
				title={modal?.id ? t('classes.edit') : t('classes.add')}
				footer={
					<>
						{modal?.id && (
							<Button variant="outline" className="mr-auto" onClick={() => { setDel(rows.find((r) => r.id === modal.id)); setModal(null); }}>
								{t('action.delete')}
							</Button>
						)}
						<Button variant="outline" onClick={() => setModal(null)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="class-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="class-form" className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={save} noValidate>
					<Select className="sm:col-span-2" label={t('classes.subject')} options={allMapel.map((m) => ({ value: m, label: m }))} {...field('mapel')} />
					<Select label={t('classes.col.level')} options={JENJANG.map((j) => ({ value: j, label: j }))} {...field('jenjang')} />
					<Select label={t('classes.day')} options={DAYS.map((d) => ({ value: d, label: t(`dayLong.${d}`) }))} {...field('day')} />
					<Select label={t('classes.start')} options={[13, 14, 15, 16, 17, 18, 19].map((h) => ({ value: String(h), label: pad(h) }))} {...field('start')} />
					<Select label={t('classes.col.room')} error={errors.room} options={ROOMS.map((r) => ({ value: r, label: r }))} {...field('room')} />
					<Select className="sm:col-span-2" label={t('classes.col.tutor')} options={tutorNames.map((n) => ({ value: n, label: n }))} {...field('tutor')} />
					<Input label={t('classes.col.seats')} type="number" min="0" max="8" error={errors.enrolled} {...field('enrolled')} />
				</form>
			</Modal>

			<ConfirmDelete
				item={del?.name ?? null}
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
