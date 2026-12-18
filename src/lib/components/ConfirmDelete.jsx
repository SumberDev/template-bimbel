/** Modal konfirmasi hapus. `item` = nama data (teks). */
import Modal from './Modal.jsx';
import Button from './Button.jsx';
import { t } from '../i18n/index.js';

/** @param {{ item: string | null, onCancel: () => void, onConfirm: () => void }} props */
export default function ConfirmDelete({ item, onCancel, onConfirm }) {
	return (
		<Modal
			open={item != null}
			onClose={onCancel}
			size="sm"
			title={t('confirm.deleteTitle')}
			footer={
				<>
					<Button variant="outline" onClick={onCancel}>
						{t('action.cancel')}
					</Button>
					<Button variant="danger" onClick={onConfirm}>
						{t('action.delete')}
					</Button>
				</>
			}
		>
			<p className="text-sm text-fg">{t('confirm.deleteText', { item: item ?? '' })}</p>
		</Modal>
	);
}
