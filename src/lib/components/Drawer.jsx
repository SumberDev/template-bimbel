/**
 * Panel geser dari kanan (detail kartu). Berbasis <dialog> native: Esc menutup, klik latar menutup, fokus terkunci.
 * Di HP penuh lebar.
 */
import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { t } from '../i18n/index.js';

/** @param {{ open?: boolean, onClose?: () => void, title: string, children?: import('react').ReactNode, footer?: import('react').ReactNode }} props */
export default function Drawer({ open = false, onClose, title, children, footer }) {
	/** @type {import('react').RefObject<HTMLDialogElement | null>} */
	const ref = useRef(null);
	const titleId = useId();
	const onCloseRef = useRef(onClose);
	useEffect(() => {
		onCloseRef.current = onClose;
	});
	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		else if (!open && dialog.open) dialog.close();
	}, [open]);
	useEffect(() => {
		const dialog = ref.current;
		return () => {
			if (dialog?.open) dialog.close();
		};
	}, []);

	return (
		<dialog
			ref={ref}
			aria-labelledby={titleId}
			className="m-0 mr-0 ml-auto h-dvh max-h-none w-full max-w-md border-l-2 border-ink bg-surface p-0 text-fg backdrop:bg-black/50"
			onClose={() => onCloseRef.current?.()}
			onClick={(e) => {
				if (e.target === ref.current) onCloseRef.current?.();
			}}
		>
			{open && (
				<div className="flex h-dvh flex-col">
					<header className="flex items-center justify-between gap-4 border-b-2 border-line px-5 py-4">
						<h2 id={titleId} className="min-w-0 truncate text-lg font-bold">
							{title}
						</h2>
						<button type="button" className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg" aria-label={t('action.close')} onClick={() => onCloseRef.current?.()}>
							<X className="size-5" aria-hidden="true" />
						</button>
					</header>
					<div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
					{footer && <footer className="flex flex-wrap justify-end gap-2 border-t-2 border-line px-5 py-3">{footer}</footer>}
				</div>
			)}
		</dialog>
	);
}
