/** Tombol ubah + hapus per baris. */
import { Pencil, Trash2 } from 'lucide-react';
import { t } from '../i18n/index.js';

/** @param {{ onEdit?: () => void, onDelete?: () => void, extra?: import('react').ReactNode }} props */
export default function RowActions({ onEdit, onDelete, extra }) {
	const cls = 'grid size-10 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-fg';
	return (
		<div className="flex items-center justify-end gap-0.5">
			{extra}
			{onEdit && (
				<button type="button" className={cls} aria-label={t('action.edit')} title={t('action.edit')} onClick={onEdit}>
					<Pencil className="size-4" aria-hidden="true" />
				</button>
			)}
			{onDelete && (
				<button type="button" className={`${cls} hover:!text-red-700 dark:hover:!text-red-400`} aria-label={t('action.delete')} title={t('action.delete')} onClick={onDelete}>
					<Trash2 className="size-4" aria-hidden="true" />
				</button>
			)}
		</div>
	);
}
