/** Rencana belajar: panel kecil yang menempel di pojok kiri bawah, muncul setelah ada kelas yang dipilih. */
import { useState } from 'react';
import { NotebookPen, X, ChevronUp } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import { ITEMS } from './Etalase.jsx';
import { plan, usePlan } from '../../lib/stores/plan.js';
import { t, tm } from '../../lib/i18n/index.js';
import { formatRupiah } from '../../lib/utils/format.js';

/** @param {{ onBook: () => void }} props */
export default function PlanDock({ onBook }) {
	const ids = usePlan();
	const [open, setOpen] = useState(false);
	const copy = tm('landing.shop.items');
	const picked = ITEMS.filter((i) => ids.includes(i.id));
	if (picked.length === 0) return null;
	const monthly = picked.filter((i) => !i.perSession).reduce((s, i) => s + i.price, 0);

	return (
		<aside aria-label={t('landing.plan.title')} className="fixed bottom-3 left-3 z-50 w-[min(21rem,calc(100vw-1.5rem))] sm:bottom-5 sm:left-5">
			<div className="retro-card shadow-[4px_5px_0_var(--ink)]">
				<button type="button" className="flex min-h-14 w-full items-center gap-3 rounded-[var(--radius-card)] px-4 py-2 text-left" aria-expanded={open} aria-controls="plan-list" onClick={() => setOpen((v) => !v)}>
					<span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-accent-fg">
						<NotebookPen className="size-[18px]" aria-hidden="true" />
					</span>
					<span className="min-w-0 flex-1">
						<span className="block truncate text-sm font-extrabold">{t('landing.plan.count', { n: picked.length })}</span>
						<span className="block truncate text-xs font-semibold text-muted tabular-nums">{t('landing.plan.total', { total: formatRupiah(monthly) })}</span>
					</span>
					<ChevronUp className={`size-5 shrink-0 text-muted transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
				</button>
				{open && (
					<div id="plan-list" className="border-t-2 border-line px-4 pt-3 pb-4">
						<ul className="grid grid-cols-1 gap-1.5">
							{picked.map((i) => (
								<li key={i.id} className="flex items-center gap-2 text-sm">
									<span className="min-w-0 flex-1 truncate font-medium">{copy[i.id].name}</span>
									<button type="button" className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg" aria-label={t('landing.plan.remove', { name: copy[i.id].name })} onClick={() => plan.remove(i.id)}>
										<X className="size-4" aria-hidden="true" />
									</button>
								</li>
							))}
						</ul>
						<Button block className="mt-3" onClick={onBook}>
							{t('landing.plan.book')}
						</Button>
					</div>
				)}
			</div>
		</aside>
	);
}
