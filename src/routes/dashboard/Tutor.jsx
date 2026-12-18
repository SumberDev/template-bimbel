import { useState } from 'react';
import { UserPlus, BadgeCheck } from 'lucide-react';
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
import { SparkBars, SparkLine, Ring, SegBar } from '../../lib/charts/Viz.jsx';
import { makeTutors } from '../../lib/data/bimbel.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';
import { useCrud, useFilterParam } from '../../lib/utils/useCrud.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const initial = makeTutors(26, 202);
const MAPEL = ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'Bahasa Inggris', 'Bahasa Indonesia', 'IPA', 'Calistung', 'Ekonomi'];
const empty = () => ({ name: '', mapel: MAPEL[0], tipe: 'paruh', hours: '20', rate: '65000', phone: '' });

export default function Tutor() {
	const { rows, add, update, remove } = useCrud(initial, 'TT', 3);
	const [tipe, setTipe] = useFilterParam('tipe');
	const [honor, setHonor] = useFilterParam('honor');
	const [modal, setModal] = useState(/** @type {null | { id: string | null }} */ (null));
	const [del, setDel] = useState(/** @type {any} */ (null));
	const [form, setForm] = useState(empty);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const intl = i18n.intl;
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

	const shown = rows.filter((r) => (!tipe || r.tipe === tipe) && (!honor || r.honorStatus === honor));
	const totalHonor = rows.reduce((s, r) => s + r.honor, 0);
	const unpaid = rows.filter((r) => r.honorStatus !== 'dibayar');
	const unpaidSum = unpaid.reduce((s, r) => s + r.honor, 0);
	const totalHours = rows.reduce((s, r) => s + r.hours, 0);

	const columns = [
		{ key: 'name', label: t('tutors.col.name'), sortable: true },
		{ key: 'mapel', label: t('tutors.col.subject'), sortable: true, hideBelow: 'md' },
		{ key: 'tipe', label: t('tutors.col.type'), hideBelow: 'lg' },
		{ key: 'hours', label: t('tutors.col.hours'), sortable: true, align: 'right', hideBelow: 'sm' },
		{ key: 'honor', label: t('tutors.col.honor'), sortable: true, align: 'right' },
		{ key: 'honorStatus', label: t('tutors.col.status'), sortable: true }
	];

	function openNew() {
		setForm(empty());
		setErrors({});
		setModal({ id: null });
	}
	function openEdit(r) {
		setForm({ name: r.name, mapel: r.mapel, tipe: r.tipe, hours: String(r.hours), rate: String(r.rate), phone: r.phone });
		setErrors({});
		setModal({ id: r.id });
	}
	function save(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 3) next.name = t('validation.required');
		if (!/^[0-9+\-\s]{8,16}$/.test(form.phone)) next.phone = t('validation.phone');
		if (!(Number(form.hours) >= 0)) next.hours = t('validation.integer');
		if (!(Number(form.rate) > 0)) next.rate = t('validation.positive');
		setErrors(next);
		if (Object.keys(next).length) return;
		const hours = Number(form.hours);
		const rate = Number(form.rate);
		const data = { name: form.name, mapel: form.mapel, tipe: form.tipe, phone: form.phone, hours, rate, honor: hours * rate };
		if (modal?.id) {
			update(modal.id, data);
			toast.success(t('toast.updated'));
		} else {
			add({ ...data, honorStatus: 'proses', students: 0 });
			toast.success(t('toast.created'));
		}
		setModal(null);
	}
	function pay(r) {
		update(r.id, { honorStatus: 'dibayar' });
		toast.success(t('tutors.paid', { name: r.name }));
	}

	function cell(row, col) {
		switch (col.key) {
			case 'name':
				return (
					<div className="min-w-0">
						<p className="truncate font-semibold text-fg">{row.name}</p>
						<p className="truncate text-xs text-muted">{`${row.id} · ${row.phone}`}</p>
					</div>
				);
			case 'tipe':
				return <Badge tone={STATUS_TONE[row.tipe]}>{t(`status.${row.tipe}`)}</Badge>;
			case 'hours':
				return <span className="tabular-nums">{row.hours}</span>;
			case 'honor':
				return <span className="font-semibold whitespace-nowrap tabular-nums">{formatRupiah(row.honor)}</span>;
			case 'honorStatus':
				return (
					<Badge tone={STATUS_TONE[row.honorStatus]} dot>
						{t(`status.${row.honorStatus}`)}
					</Badge>
				);
			default:
				return row[col.key];
		}
	}

	return (
		<>
			<title>{`${t('nav.tutors')} · ${t('brand.name')}`}</title>
			<PageHeader
				title={t('nav.tutors')}
				actions={
					<Button data-testid="open-modal" onClick={openNew}>
						<UserPlus className="size-4" aria-hidden="true" />
						{t('tutors.add')}
					</Button>
				}
			/>

			<div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<MiniStat label={t('tutors.totalHonor')} value={formatRupiahShort(totalHonor, intl)} delta="+6%" tone="accent">
					<SparkLine data={[41, 43, 42, 46, 45, 49, 52]} area ariaLabel={t('tutors.honorAria')} />
				</MiniStat>
				<MiniStat label={t('tutors.unpaid')} value={formatRupiahShort(unpaidSum, intl)}>
					<div className="flex items-center gap-3">
						<Ring value={rows.length - unpaid.length} max={rows.length} label={`${Math.round(((rows.length - unpaid.length) / rows.length) * 100)}%`} ariaLabel={t('tutors.paidShareAria')} size={64} />
						<span className="text-xs font-semibold text-muted">{t('tutors.paidShare')}</span>
					</div>
				</MiniStat>
				<MiniStat label={t('tutors.hours')} value={String(totalHours)} delta="+3%">
					<SparkBars data={[...rows].sort((a, b) => b.hours - a.hours).slice(0, 14).map((r) => r.hours)} ariaLabel={t('tutors.hoursAria')} color="var(--accent)" />
				</MiniStat>
				<MiniStat label={t('tutors.mix')} value={String(rows.length)}>
					<SegBar ariaLabel={t('tutors.mixAria')} data={['tetap', 'paruh'].map((k, i) => ({ label: t(`status.${k}`), value: rows.filter((r) => r.tipe === k).length, color: i ? 'var(--accent)' : 'var(--primary)' }))} />
				</MiniStat>
			</div>

			<Card padded={false} className="p-4 sm:p-5">
				<DataTable
					rows={shown}
					columns={columns}
					searchKeys={['name', 'mapel', 'id']}
					searchPlaceholder={t('tutors.search')}
					cell={cell}
					toolbar={
						<>
							<Select aria-label={t('tutors.col.type')} value={tipe} onChange={(e) => setTipe(e.target.value)} options={[{ value: '', label: t('tutors.allTypes') }, { value: 'tetap', label: t('status.tetap') }, { value: 'paruh', label: t('status.paruh') }]} />
							<Select aria-label={t('tutors.col.status')} value={honor} onChange={(e) => setHonor(e.target.value)} options={[{ value: '', label: t('tutors.allHonor') }, ...['dibayar', 'proses', 'tertunda'].map((s) => ({ value: s, label: t(`status.${s}`) }))]} />
						</>
					}
					actions={(r) => (
						<RowActions
							onEdit={() => openEdit(r)}
							onDelete={() => setDel(r)}
							extra={
								r.honorStatus !== 'dibayar' && (
									<button type="button" className="grid size-10 place-items-center rounded-full text-primary hover:bg-primary-soft" aria-label={t('tutors.pay')} title={t('tutors.pay')} onClick={() => pay(r)}>
										<BadgeCheck className="size-[18px]" aria-hidden="true" />
									</button>
								)
							}
						/>
					)}
				/>
			</Card>

			<Modal
				open={!!modal}
				onClose={() => setModal(null)}
				title={modal?.id ? t('tutors.edit') : t('tutors.add')}
				footer={
					<>
						<Button variant="outline" onClick={() => setModal(null)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="tutor-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="tutor-form" className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={save} noValidate>
					<Input className="sm:col-span-2" label={t('tutors.col.name')} required error={errors.name} {...field('name')} />
					<Select label={t('tutors.col.subject')} options={MAPEL.map((m) => ({ value: m, label: m }))} {...field('mapel')} />
					<Select label={t('tutors.col.type')} options={[{ value: 'tetap', label: t('status.tetap') }, { value: 'paruh', label: t('status.paruh') }]} {...field('tipe')} />
					<Input label={t('tutors.col.hours')} type="number" min="0" error={errors.hours} {...field('hours')} />
					<Input label={t('tutors.rate')} type="number" min="0" step="5000" error={errors.rate} {...field('rate')} />
					<Input className="sm:col-span-2" label={t('form.phone')} required error={errors.phone} inputMode="tel" {...field('phone')} />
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
