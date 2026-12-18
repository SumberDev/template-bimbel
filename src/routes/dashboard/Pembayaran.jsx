import { useState } from 'react';
import { ReceiptText, CircleCheck } from 'lucide-react';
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
import { makePayments, makeStudents, SPP, PAY_METHODS } from '../../lib/data/bimbel.js';
import { REF_DATE } from '../../lib/data/dummy.js';
import { STATUS_TONE } from '../../lib/config/status.js';
import { formatRupiah, formatRupiahShort, formatDate } from '../../lib/utils/format.js';
import { useCrud, useFilterParam } from '../../lib/utils/useCrud.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';

const initial = makePayments(64, 505);
const students = makeStudents().filter((s) => s.status !== 'alumni');
const STATUSES = ['lunas', 'belum', 'terlambat', 'sebagian'];
const empty = () => ({ student: students[0].name, amount: String(SPP[students[0].jenjang]), due: '2026-12-20', status: 'belum' });

export default function Pembayaran() {
	const { rows, add, update, remove } = useCrud(initial, 'INV-2612', 3);
	const [status, setStatus] = useFilterParam('status');
	const [modal, setModal] = useState(/** @type {null | { id: string | null }} */ (null));
	const [del, setDel] = useState(/** @type {any} */ (null));
	const [form, setForm] = useState(empty);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const intl = i18n.intl;
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

	const shown = rows.filter((r) => !status || r.status === status);
	const billed = rows.reduce((s, r) => s + r.amount, 0);
	const collected = rows.reduce((s, r) => s + r.paid, 0);
	const arrears = rows.filter((r) => r.status === 'terlambat');
	const arrearsSum = arrears.reduce((s, r) => s + r.amount - r.paid, 0);
	const byMethod = PAY_METHODS.map((m) => ({ label: t(`method.${m}`), value: rows.filter((r) => r.method === m).length }));

	const columns = [
		{ key: 'id', label: t('pay.col.invoice'), sortable: true, hideBelow: 'lg' },
		{ key: 'student', label: t('pay.col.student'), sortable: true },
		{ key: 'amount', label: t('pay.col.amount'), sortable: true, align: 'right' },
		{ key: 'due', label: t('pay.col.due'), sortable: true, hideBelow: 'md' },
		{ key: 'method', label: t('pay.col.method'), hideBelow: 'lg' },
		{ key: 'status', label: t('pay.col.status'), sortable: true }
	];

	function openNew() {
		setForm(empty());
		setErrors({});
		setModal({ id: null });
	}
	function openEdit(r) {
		setForm({ student: r.student, amount: String(r.amount), due: r.due.slice(0, 10), status: r.status });
		setErrors({});
		setModal({ id: r.id });
	}
	function save(e) {
		e.preventDefault();
		const next = {};
		if (!(Number(form.amount) > 0)) next.amount = t('validation.positive');
		if (!form.due) next.due = t('validation.required');
		setErrors(next);
		if (Object.keys(next).length) return;
		const s = students.find((x) => x.name === form.student) ?? students[0];
		const amount = Number(form.amount);
		const data = { student: s.name, jenjang: s.jenjang, parent: s.parent, amount, due: new Date(`${form.due}T09:00:00+07:00`).toISOString(), status: form.status, paid: form.status === 'lunas' ? amount : form.status === 'sebagian' ? Math.round(amount / 2) : 0 };
		if (modal?.id) {
			update(modal.id, data);
			toast.success(t('toast.updated'));
		} else {
			add({ ...data, month: 'des', method: data.paid ? 'transfer' : 'belum' });
			toast.success(t('toast.created'));
		}
		setModal(null);
	}
	function markPaid(r) {
		update(r.id, { status: 'lunas', paid: r.amount, method: r.method === 'belum' ? 'qris' : r.method });
		toast.success(t('pay.markedPaid', { name: r.student }));
	}

	function cell(row, col) {
		switch (col.key) {
			case 'student':
				return (
					<div className="min-w-0">
						<p className="truncate font-semibold text-fg">{row.student}</p>
						<p className="truncate text-xs text-muted">{`${row.jenjang} · ${row.parent}`}</p>
					</div>
				);
			case 'amount':
				return <span className="font-semibold whitespace-nowrap tabular-nums">{formatRupiah(row.amount)}</span>;
			case 'due':
				return <span className="whitespace-nowrap">{formatDate(row.due, 'medium', intl)}</span>;
			case 'method':
				return t(`method.${row.method}`);
			case 'status':
				return (
					<Badge tone={STATUS_TONE[row.status]} dot>
						{t(`status.${row.status}`)}
					</Badge>
				);
			default:
				return <span className="tabular-nums">{row[col.key]}</span>;
		}
	}

	return (
		<>
			<title>{`${t('nav.payments')} · ${t('brand.name')}`}</title>
			<PageHeader
				title={t('nav.payments')}
				actions={
					<Button data-testid="open-modal" onClick={openNew}>
						<ReceiptText className="size-4" aria-hidden="true" />
						{t('pay.add')}
					</Button>
				}
			/>

			<div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				<MiniStat label={t('pay.collected')} value={formatRupiahShort(collected, intl)} delta="+8%" tone="accent">
					<div className="flex items-center gap-3">
						<Ring value={collected} max={billed} label={`${Math.round((collected / billed) * 100)}%`} ariaLabel={t('pay.collectedAria')} size={64} />
						<span className="text-xs font-semibold text-muted">{`${t('pay.ofBilled')} ${formatRupiahShort(billed, intl)}`}</span>
					</div>
				</MiniStat>
				<MiniStat label={t('pay.arrears')} value={formatRupiahShort(arrearsSum, intl)} delta="-5%" up={false}>
					<SparkLine data={[9, 8.4, 8.9, 7.7, 7.2, 6.8, 6.1]} ariaLabel={t('pay.arrearsAria')} color="var(--primary)" />
				</MiniStat>
				<MiniStat label={t('pay.lateCount')} value={String(arrears.length)}>
					<SparkBars data={[5, 7, 6, 8, 6, 5, arrears.length]} ariaLabel={t('pay.lateAria')} color="var(--accent)" />
				</MiniStat>
				<MiniStat label={t('pay.methods')} value="">
					<SegBar ariaLabel={t('pay.methodsAria')} data={byMethod} />
				</MiniStat>
			</div>

			<Card padded={false} className="p-4 sm:p-5">
				<DataTable
					rows={shown}
					columns={columns}
					searchKeys={['student', 'id', 'parent']}
					searchPlaceholder={t('pay.search')}
					cell={cell}
					toolbar={<Select aria-label={t('pay.col.status')} value={status} onChange={(e) => setStatus(e.target.value)} options={[{ value: '', label: t('pay.allStatus') }, ...STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) }))]} />}
					actions={(r) => (
						<RowActions
							onEdit={() => openEdit(r)}
							onDelete={() => setDel(r)}
							extra={
								r.status !== 'lunas' && (
									<button type="button" className="grid size-10 place-items-center rounded-full text-primary hover:bg-primary-soft" aria-label={t('pay.markPaid')} title={t('pay.markPaid')} onClick={() => markPaid(r)}>
										<CircleCheck className="size-[18px]" aria-hidden="true" />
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
				title={modal?.id ? t('pay.edit') : t('pay.add')}
				footer={
					<>
						<Button variant="outline" onClick={() => setModal(null)}>
							{t('action.cancel')}
						</Button>
						<Button type="submit" form="pay-form">
							{t('action.save')}
						</Button>
					</>
				}
			>
				<form id="pay-form" className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={save} noValidate>
					<Select className="sm:col-span-2" label={t('pay.col.student')} options={students.map((s) => ({ value: s.name, label: `${s.name} (${s.jenjang})` }))} {...field('student')} />
					<Input label={t('pay.col.amount')} type="number" min="0" step="5000" required error={errors.amount} {...field('amount')} />
					<Input label={t('pay.col.due')} type="date" required error={errors.due} {...field('due')} />
					<Select className="sm:col-span-2" label={t('pay.col.status')} options={STATUSES.map((s) => ({ value: s, label: t(`status.${s}`) }))} {...field('status')} />
				</form>
			</Modal>

			<ConfirmDelete
				item={del?.id ?? null}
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
