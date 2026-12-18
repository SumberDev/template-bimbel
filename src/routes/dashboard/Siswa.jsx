import { useState } from 'react';
import { UserPlus } from 'lucide-react';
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
import { SparkLine, SparkBars, Ring, SegBar } from '../../lib/charts/Viz.jsx';
import { makeStudents, JENJANG } from '../../lib/data/bimbel.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { REF_DATE } from '../../lib/data/dummy.js';
import { useCrud, useFilterParam } from '../../lib/utils/useCrud.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';

const initial = makeStudents(48, 101);
const GROWTH = [168, 171, 175, 174, 180, 186, 192, 196, 201, 205, 210, 214];
const PROGRAM_OPTIONS = ['Reguler', 'Intensif', 'Privat'];
const empty = () => ({ name: '', jenjang: 'SD', grade: '4', program: 'Reguler SD', parent: '', phone: '', status: 'trial' });

export default function Siswa() {
	const { rows, add, update, remove } = useCrud(initial, 'SW');
	const [jenjang, setJenjang] = useFilterParam('jenjang');
	const [status, setStatus] = useFilterParam('status');
	const [modal, setModal] = useState(/** @type {null | { id: string | null }} */ (null));
	const [del, setDel] = useState(/** @type {any} */ (null));
	const [form, setForm] = useState(empty);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

	const programOptions = [...new Set([...PROGRAM_OPTIONS.map((p) => `${p} ${form.jenjang}`), form.program])].map((p) => ({ value: p, label: p }));
	const shown = rows.filter((r) => (!jenjang || r.jenjang === jenjang) && (!status || r.status === status));
	const active = rows.filter((r) => r.status === 'aktif').length;
	const trial = rows.filter((r) => r.status === 'trial').length;
	const avgAtt = Math.round(rows.reduce((s, r) => s + r.attendance, 0) / rows.length);

	const columns = [
		{ key: 'name', label: t('students.col.name'), sortable: true },
		{ key: 'jenjang', label: t('students.col.level'), sortable: true },
		{ key: 'program', label: t('students.col.program'), hideBelow: 'md' },
		{ key: 'parent', label: t('students.col.parent'), hideBelow: 'lg' },
		{ key: 'attendance', label: t('students.col.attendance'), sortable: true, align: 'right', hideBelow: 'sm' },
		{ key: 'status', label: t('students.col.status'), sortable: true }
	];

	function openNew() {
		setForm(empty());
		setErrors({});
		setModal({ id: null });
	}
	function openEdit(r) {
		setForm({ name: r.name, jenjang: r.jenjang, grade: String(r.grade), program: r.program, parent: r.parent, phone: r.phone, status: r.status });
		setErrors({});
		setModal({ id: r.id });
	}
	function save(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 3) next.name = t('validation.required');
		if (form.parent.trim().length < 3) next.parent = t('validation.required');
		if (!/^[0-9+\-\s]{8,16}$/.test(form.phone)) next.phone = t('validation.phone');
		setErrors(next);
		if (Object.keys(next).length) return;
		const data = { ...form, grade: Number(form.grade) };
		if (modal?.id) {
			update(modal.id, data);
			toast.success(t('toast.updated'));
		} else {
			add({ ...data, school: '', joinedAt: REF_DATE.toISOString(), attendance: 100 });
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
						<p className="truncate text-xs text-muted">{`${row.id} · ${row.school || t('students.noSchool')}`}</p>
					</div>
				);
			case 'jenjang':
				return <span className="tabular-nums">{`${row.jenjang} ${row.grade}`}</span>;
			case 'attendance':
				return <span className="tabular-nums">{`${row.attendance}%`}</span>;
			case 'status':
				return (
					<Badge tone={STATUS_TONE[row.status]} dot>
						{t(`status.${row.status}`)}
					</Badge>
				);
			default:
				return row[col.key];
		}
	}

	return (
		<>
			<title>{`${t('nav.students')} · ${t('brand.name')}`}</title>
			<PageHeader
				title={t('nav.students')}
				actions={
					<Button data-testid="open-modal" onClick={openNew}>
						<UserPlus className="size-4" aria-hidden="true" />
						{t('students.add')}
					</Button>
				}
			/>

			<div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<MiniStat label={t('students.active')} value={String(active + 160)} delta="+4%">
					<SparkLine data={GROWTH} ariaLabel={t('students.growthAria')} area />
				</MiniStat>
				<MiniStat label={t('students.trial')} value={String(trial)}>
					<div className="flex items-center gap-3">
						<Ring value={68} max={100} label="68%" ariaLabel={t('students.convertAria')} size={64} />
						<span className="text-xs font-semibold text-muted">{t('students.convert')}</span>
					</div>
				</MiniStat>
				<MiniStat label={t('students.attendance')} value={`${avgAtt}%`} delta="+2%">
					<SparkBars data={[88, 90, 87, 91, 93, 92, 94]} ariaLabel={t('students.attendanceAria')} color="var(--chart-3)" />
				</MiniStat>
				<MiniStat label={t('students.byLevel')} value={String(rows.length)}>
					<SegBar ariaLabel={t('students.byLevelAria')} data={JENJANG.map((j) => ({ label: j, value: rows.filter((r) => r.jenjang === j).length }))} />
				</MiniStat>
			</div>

			<Card padded={false} className="p-4 sm:p-5">
				<DataTable
					rows={shown}
					columns={columns}
					searchKeys={['name', 'id', 'parent', 'school']}
					searchPlaceholder={t('students.search')}
					cell={cell}
					toolbar={
						<>
							<Select aria-label={t('students.col.level')} value={jenjang} onChange={(e) => setJenjang(e.target.value)} options={[{ value: '', label: t('students.allLevels') }, ...JENJANG.map((j) => ({ value: j, label: j }))]} />
							<Select aria-label={t('students.col.status')} value={status} onChange={(e) => setStatus(e.target.value)} options={[{ value: '', label: t('students.allStatus') }, ...['aktif', 'trial', 'cuti', 'alumni'].map((s) => ({ value: s, label: t(`status.${s}`) }))]} />
						</>
					}
					actions={(r) => <RowActions onEdit={() => openEdit(r)} onDelete={() => setDel(r)} />}
				/>
			</Card>

			<Modal
				open={!!modal}
				onClose={() => setModal(null)}
				title={modal?.id ? t('students.edit') : t('students.add')}
				footer={
					<>
						<Button variant="outline" onClick={() => setModal(null)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="student-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="student-form" className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={save} noValidate>
					<Input className="sm:col-span-2" label={t('students.col.name')} required error={errors.name} {...field('name')} />
					<Select label={t('students.col.level')} options={JENJANG.map((j) => ({ value: j, label: j }))} value={form.jenjang} onChange={(e) => setForm((f) => ({ ...f, jenjang: e.target.value, program: `Reguler ${e.target.value}` }))} />
					<Input label={t('students.grade')} type="number" min="1" max="12" {...field('grade')} />
					<Select className="sm:col-span-2" label={t('students.col.program')} options={programOptions} {...field('program')} />
					<Input label={t('students.col.parent')} required error={errors.parent} {...field('parent')} />
					<Input label={t('form.phone')} required error={errors.phone} inputMode="tel" placeholder="0812-3456-7890" {...field('phone')} />
					<Select className="sm:col-span-2" label={t('students.col.status')} options={['aktif', 'trial', 'cuti', 'alumni'].map((s) => ({ value: s, label: t(`status.${s}`) }))} {...field('status')} />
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
