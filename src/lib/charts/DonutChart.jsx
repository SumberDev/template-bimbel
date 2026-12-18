/**
 * Donat SVG + legenda. <DonutChart data={[{ label: translate('x'), value: 40 }]} centerLabel={translate('total')} ariaLabel={translate('...')} />
 * Warna default diambil dari skala primer & aksen (bukan biru/ungu).
 */
const palette = ['var(--primary)', 'var(--accent)', 'var(--chart-3)', 'var(--chart-4)', 'var(--color-primary-300)', 'var(--muted)'];
const R = 60;
const C = 2 * Math.PI * R;

/** @param {{ data: { label: string, value: number, color?: string }[], centerLabel?: string, centerValue?: string, format?: (v: number) => string, ariaLabel: string, className?: string }} props */
export default function DonutChart({ data, centerLabel, centerValue, format = (v) => String(v), ariaLabel, className = '' }) {
	const total = data.reduce((s, d) => s + d.value, 0) || 1;
	let acc = 0;
	const segments = data.map((d, i) => {
		const len = (d.value / total) * C;
		const seg = { ...d, color: d.color ?? palette[i % palette.length], len, offset: acc };
		acc += len;
		return seg;
	});

	return (
		<div className={`flex min-w-0 flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row ${className}`}>
			<div className="relative size-40 shrink-0">
				<svg viewBox="0 0 160 160" className="size-full -rotate-90" role="img" aria-label={ariaLabel}>
					<circle cx="80" cy="80" r={R} fill="none" stroke="var(--surface-2)" strokeWidth="18" />
					{segments.map((s, i) => (
						<circle key={i} cx="80" cy="80" r={R} fill="none" stroke={s.color} strokeWidth="18" strokeDasharray={`${Math.max(0, s.len - 2)} ${C}`} strokeDashoffset={-s.offset} />
					))}
				</svg>
				{(centerLabel || centerValue) && (
					<div className="absolute inset-0 grid place-content-center text-center">
						{centerValue && <p className="text-xl font-bold text-fg tabular-nums">{centerValue}</p>}
						{centerLabel && <p className="text-xs text-muted">{centerLabel}</p>}
					</div>
				)}
			</div>
			<ul className="grid w-full min-w-0 grid-cols-1 gap-2 text-sm sm:flex-1">
				{segments.map((s, i) => (
					<li key={i} className="flex items-center justify-between gap-3">
						<span className="flex min-w-0 items-center gap-2">
							<span className="size-2.5 shrink-0 rounded-full" style={{ background: s.color }}></span>
							<span className="truncate text-fg">{s.label}</span>
						</span>
						<span className="text-muted tabular-nums">{format(s.value)}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
