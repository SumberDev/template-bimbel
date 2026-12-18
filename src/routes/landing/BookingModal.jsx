/** Form daftar kelas percobaan (demo, validasi sisi klien) + pesan WhatsApp. */
import { useState } from 'react';
import Modal from '../../lib/components/Modal.jsx';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import Select from '../../lib/components/Select.jsx';
import Textarea from '../../lib/components/Textarea.jsx';
import { ITEMS } from './Etalase.jsx';
import { plan, usePlan } from '../../lib/stores/plan.js';
import { toast } from '../../lib/stores/toast.js';
import { t, tm } from '../../lib/i18n/index.js';

const empty = () => ({ name: '', level: 'SD', phone: '', slot: 'sen', note: '' });
const SLOTS = ['sen', 'sel', 'rab', 'kam', 'jum', 'sab'];

/** @param {{ open: boolean, onClose: () => void, mode?: 'book' | 'chat' }} props */
export default function BookingModal({ open, onClose, mode = 'book' }) {
	const ids = usePlan();
	const copy = tm('landing.shop.items');
	const [form, setForm] = useState(empty);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });
	const picked = ITEMS.filter((i) => ids.includes(i.id));

	function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 3) next.name = t('validation.required');
		if (!/^[0-9+\-\s]{8,16}$/.test(form.phone)) next.phone = t('validation.phone');
		if (mode === 'chat' && form.note.trim().length < 5) next.note = t('validation.required');
		setErrors(next);
		if (Object.keys(next).length) return;
		toast.success(t(mode === 'chat' ? 'landing.book.sentChat' : 'landing.book.sent', { name: form.name.split(' ')[0] }));
		setForm(empty());
		if (mode === 'book') plan.clear();
		onClose();
	}

	return (
		<Modal
			open={open}
			onClose={onClose}
			title={t(mode === 'chat' ? 'landing.book.chatTitle' : 'landing.book.title')}
			footer={
				<>
					<Button variant="outline" onClick={onClose}>
						{t('action.cancel')}
					</Button>
					<Button type="submit" form="book-form">
						{t(mode === 'chat' ? 'landing.book.sendChat' : 'landing.book.submit')}
					</Button>
				</>
			}
		>
			<form id="book-form" className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={submit} noValidate>
				{mode === 'book' && picked.length > 0 && (
					<div className="rounded-2xl border-2 border-dashed border-line bg-surface-2 p-3 sm:col-span-2">
						<p className="text-xs font-bold text-muted">{t('landing.book.picked')}</p>
						<p className="mt-1 text-sm font-semibold text-fg">{picked.map((i) => copy[i.id].name).join(', ')}</p>
					</div>
				)}
				<Input className="sm:col-span-2" label={t('landing.book.name')} required error={errors.name} autoComplete="name" {...field('name')} />
				<Select label={t('landing.book.level')} options={['SD', 'SMP', 'SMA'].map((l) => ({ value: l, label: l }))} {...field('level')} />
				<Input label={t('landing.book.phone')} required error={errors.phone} inputMode="tel" autoComplete="tel" placeholder="0812-5500-1414" {...field('phone')} />
				{mode === 'book' ? (
					<Select className="sm:col-span-2" label={t('landing.book.slot')} options={SLOTS.map((s) => ({ value: s, label: t(`landing.book.slots.${s}`) }))} {...field('slot')} />
				) : (
					<Textarea className="sm:col-span-2" label={t('landing.book.message')} rows={3} error={errors.note} {...field('note')} />
				)}
			</form>
		</Modal>
	);
}
