/** Kartu ringkas: label kecil, angka retro, delta, lalu grafik mini. Dipakai di beranda dan strip halaman manajemen. */
import { TrendingUp, TrendingDown } from 'lucide-react';

/** @param {{ label: string, value: string, delta?: string, good?: boolean, up?: boolean, tone?: 'plain'|'primary'|'accent', className?: string, children?: import('react').ReactNode }} p */
export default function MiniStat({ label, value, delta, good = true, up = true, tone = 'plain', className = '', children }) {
	const toneCls = tone === 'primary' ? 'bg-primary-soft' : tone === 'accent' ? 'bg-accent/25' : 'bg-surface';
	return (
		<div className={`flex min-w-0 flex-col justify-between gap-3 rounded-[var(--radius-card)] border-2 border-line p-4 ${toneCls} ${className}`}>
			<div className="flex items-start justify-between gap-2">
				<p className="min-w-0 text-sm font-semibold text-muted">{label}</p>
				{delta && (
					<span className={`inline-flex shrink-0 items-center gap-0.5 text-xs font-bold tabular-nums ${good ? 'text-emerald-900 dark:text-emerald-400' : 'text-red-900 dark:text-red-400'}`}>
						{up ? <TrendingUp className="size-3.5" aria-hidden="true" /> : <TrendingDown className="size-3.5" aria-hidden="true" />}
						{delta}
					</span>
				)}
			</div>
			{value && <p className="num-retro text-3xl leading-none text-fg">{value}</p>}
			{children}
		</div>
	);
}
