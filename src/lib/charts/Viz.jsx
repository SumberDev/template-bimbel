/**
 * Visualisasi SVG buatan sendiri untuk panel admin. Warna dari token tema (primer, aksen, hijau daun, cokelat).
 * Semua komponen menerima ariaLabel yang SUDAH diterjemahkan.
 */
import { useState } from 'react';

export const SERIES_COLORS = ['var(--primary)', 'var(--accent)', 'var(--chart-3)', 'var(--chart-4)'];

/** Batang mini (mis. pendaftar per hari). @param {{ data: number[], ariaLabel: string, color?: string, height?: number, className?: string }} p */
export function SparkBars({ data, ariaLabel, color = 'var(--primary)', height = 44, className = '' }) {
	const max = Math.max(1, ...data);
	const w = 100 / data.length;
	return (
		<svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className={`w-full ${className}`} style={{ height }} role="img" aria-label={ariaLabel}>
			{data.map((v, i) => {
				const h = Math.max(2, (v / max) * (height - 4));
				return <rect key={i} x={i * w + w * 0.14} y={height - h} width={w * 0.72} height={h} rx={1.2} fill={color} opacity={i === data.length - 1 ? 1 : 0.55} />;
			})}
		</svg>
	);
}

/** Garis/area mini. @param {{ data: number[], ariaLabel: string, color?: string, area?: boolean, height?: number, className?: string }} p */
export function SparkLine({ data, ariaLabel, color = 'var(--primary)', area = false, height = 44, className = '' }) {
	const max = Math.max(...data);
	const min = Math.min(...data);
	const span = max - min || 1;
	const pts = data.map((v, i) => [(i / (data.length - 1)) * 100, 4 + (1 - (v - min) / span) * (height - 10)]);
	const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' ');
	return (
		<svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className={`w-full overflow-visible ${className}`} style={{ height }} role="img" aria-label={ariaLabel}>
			{area && <path d={`${d} L100 ${height} L0 ${height} Z`} fill={color} opacity="0.18" />}
			<path d={d} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
		</svg>
	);
}

/** Cincin progres. @param {{ value: number, max: number, label: string, ariaLabel: string, size?: number }} p */
export function Ring({ value, max, label, ariaLabel, size = 88 }) {
	const R = 38;
	const C = 2 * Math.PI * R;
	const f = Math.min(1, value / max);
	return (
		<div className="relative grid place-items-center" style={{ width: size, height: size }} role="img" aria-label={ariaLabel}>
			<svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
				<circle cx="50" cy="50" r={R} fill="none" stroke="var(--line)" strokeWidth="11" />
				<circle cx="50" cy="50" r={R} fill="none" stroke="var(--primary)" strokeWidth="11" strokeLinecap="round" strokeDasharray={`${f * C} ${C}`} />
			</svg>
			<span className="num-retro text-lg text-fg">{label}</span>
		</div>
	);
}

/**
 * Batang bertumpuk dengan pembacaan saat disorot.
 * @param {{ labels: string[], series: { key: string, label: string, color: string, values: number[] }[], ariaLabel: string, unit?: string, height?: number }} p
 */
export function StackedBars({ labels, series, ariaLabel, unit = '', height = 220 }) {
	const [hover, setHover] = useState(/** @type {number | null} */ (null));
	const W = 520;
	const pad = { t: 10, r: 8, b: 26, l: 30 };
	const totals = labels.map((_, i) => series.reduce((s, x) => s + x.values[i], 0));
	const max = Math.ceil(Math.max(...totals) / 20) * 20;
	const iw = W - pad.l - pad.r;
	const ih = height - pad.t - pad.b;
	const slot = iw / labels.length;
	const bw = Math.min(46, slot * 0.6);
	return (
		<div>
			<div className="mb-2 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted" aria-live="polite">
				{hover == null
					? series.map((s) => (
							<span key={s.key} className="inline-flex items-center gap-1.5">
								<span className="size-2.5 rounded-sm" style={{ background: s.color }}></span>
								{s.label}
							</span>
						))
					: [
							<span key="d" className="font-bold text-fg">{`${labels[hover]}: ${totals[hover]} ${unit}`}</span>,
							...series.map((s) => (
								<span key={s.key} className="inline-flex items-center gap-1.5 tabular-nums">
									<span className="size-2.5 rounded-sm" style={{ background: s.color }}></span>
									{`${s.label} ${s.values[hover]}`}
								</span>
							))
						]}
			</div>
			<svg viewBox={`0 0 ${W} ${height}`} className="h-auto w-full select-none" role="img" aria-label={ariaLabel}>
				{[0, 0.5, 1].map((f) => (
					<g key={f}>
						<line x1={pad.l} x2={W - pad.r} y1={pad.t + ih * (1 - f)} y2={pad.t + ih * (1 - f)} stroke="var(--line)" strokeDasharray={f ? '3 4' : undefined} />
						<text x={pad.l - 6} y={pad.t + ih * (1 - f)} dy="0.32em" textAnchor="end" className="fill-muted text-[11px]">
							{Math.round(max * f)}
						</text>
					</g>
				))}
				{labels.map((lb, i) => {
					let y = pad.t + ih;
					const x = pad.l + slot * i + (slot - bw) / 2;
					return (
						<g key={lb} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onClick={() => setHover(hover === i ? null : i)} opacity={hover == null || hover === i ? 1 : 0.5}>
							<rect x={pad.l + slot * i} y={pad.t} width={slot} height={ih} fill="transparent" />
							{series.map((s) => {
								const h = (s.values[i] / max) * ih;
								y -= h;
								return <rect key={s.key} x={x} y={y} width={bw} height={Math.max(0, h - 1.5)} rx="3" fill={s.color} />;
							})}
							<text x={x + bw / 2} y={height - 8} textAnchor="middle" className="fill-muted text-[11px]">
								{lb}
							</text>
						</g>
					);
				})}
			</svg>
		</div>
	);
}

/**
 * Heatmap hari x jam.
 * @param {{ rows: string[], cols: string[], values: number[][], ariaLabel: string, unit?: string }} p
 */
export function Heatmap({ rows, cols, values, ariaLabel, unit = '%' }) {
	const [hover, setHover] = useState(/** @type {string | null} */ (null));
	const cw = 52;
	const ch = 30;
	const W = 44 + cols.length * cw;
	const H = 22 + rows.length * ch;
	return (
		<div>
			<p className="mb-2 min-h-5 text-xs font-semibold text-fg tabular-nums" aria-live="polite">
				{hover ?? ' '}
			</p>
			<div className="relative overflow-x-auto">
				<svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[22rem] select-none" role="img" aria-label={ariaLabel}>
					{cols.map((c, ci) => (
						<text key={c} x={44 + ci * cw + cw / 2} y={12} textAnchor="middle" className="fill-muted text-[11px]">
							{c}
						</text>
					))}
					{rows.map((r, ri) => (
						<g key={r}>
							<text x={0} y={22 + ri * ch + ch / 2} dy="0.32em" className="fill-muted text-[11px]">
								{r}
							</text>
							{cols.map((c, ci) => {
								const v = values[ri][ci];
								return (
									<rect
										key={c}
										x={44 + ci * cw + 2}
										y={22 + ri * ch + 2}
										width={cw - 4}
										height={ch - 4}
										rx="7"
										fill="var(--primary)"
										opacity={0.1 + (v / 100) * 0.9}
										stroke={v >= 90 ? 'var(--ink)' : 'none'}
										strokeWidth="1.5"
										tabIndex={0}
										onMouseEnter={() => setHover(`${r} ${c}: ${v}${unit}`)}
										onFocus={() => setHover(`${r} ${c}: ${v}${unit}`)}
										onMouseLeave={() => setHover(null)}
										onBlur={() => setHover(null)}
									>
										<title>{`${r} ${c}: ${v}${unit}`}</title>
									</rect>
								);
							})}
						</g>
					))}
				</svg>
			</div>
		</div>
	);
}

/** Bar horizontal peringkat. @param {{ data: { label: string, value: number, text: string }[], ariaLabel: string, color?: string }} p */
export function HBars({ data, ariaLabel, color = 'var(--primary)' }) {
	const max = Math.max(1, ...data.map((d) => d.value));
	return (
		<ul className="grid grid-cols-1 gap-2.5" role="img" aria-label={ariaLabel}>
			{data.map((d, i) => (
				<li key={d.label} className="grid grid-cols-[1.25rem_minmax(0,7.5rem)_1fr_auto] items-center gap-2 text-sm">
					<span className="num-retro text-sm text-muted">{i + 1}</span>
					<span className="truncate font-medium text-fg">{d.label}</span>
					<span className="h-3 overflow-hidden rounded-full bg-surface-2">
						<span className="block h-full rounded-full" style={{ width: `${(d.value / max) * 100}%`, background: color }}></span>
					</span>
					<span className="text-right text-xs font-semibold text-muted tabular-nums">{d.text}</span>
				</li>
			))}
		</ul>
	);
}

/**
 * Garis banyak seri dengan legenda dan pembacaan.
 * @param {{ labels: string[], series: { key: string, label: string, color: string, values: number[] }[], ariaLabel: string, min?: number, max?: number, height?: number }} p
 */
export function MultiLine({ labels, series, ariaLabel, min = 50, max = 90, height = 200 }) {
	const [hover, setHover] = useState(/** @type {number | null} */ (null));
	const W = 520;
	const pad = { t: 12, r: 12, b: 26, l: 32 };
	const iw = W - pad.l - pad.r;
	const ih = height - pad.t - pad.b;
	const x = (i) => pad.l + (i / (labels.length - 1)) * iw;
	const y = (v) => pad.t + (1 - (v - min) / (max - min)) * ih;
	return (
		<div>
			<div className="mb-2 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted" aria-live="polite">
				{series.map((s) => (
					<span key={s.key} className="inline-flex items-center gap-1.5 tabular-nums">
						<span className="h-1 w-4 rounded-full" style={{ background: s.color }}></span>
						{hover == null ? s.label : `${s.label} ${s.values[hover]}`}
					</span>
				))}
				{hover != null && <span className="font-bold text-fg">{labels[hover]}</span>}
			</div>
			<svg viewBox={`0 0 ${W} ${height}`} className="h-auto w-full select-none" role="img" aria-label={ariaLabel}>
				{[min, (min + max) / 2, max].map((v) => (
					<g key={v}>
						<line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeDasharray="3 4" />
						<text x={pad.l - 6} y={y(v)} dy="0.32em" textAnchor="end" className="fill-muted text-[11px]">
							{v}
						</text>
					</g>
				))}
				{series.map((s) => (
					<g key={s.key}>
						<path d={s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ')} fill="none" stroke={s.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
						{s.values.map((v, i) => (
							<circle key={i} cx={x(i)} cy={y(v)} r={hover === i ? 5 : 3.2} fill="var(--surface)" stroke={s.color} strokeWidth="2.2" />
						))}
					</g>
				))}
				{labels.map((lb, i) => (
					<g key={lb} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onClick={() => setHover(hover === i ? null : i)}>
						<rect x={x(i) - iw / labels.length / 2} y={pad.t} width={iw / labels.length} height={ih} fill="transparent" />
						<text x={x(i)} y={height - 8} textAnchor="middle" className="fill-muted text-[11px]">
							{lb}
						</text>
					</g>
				))}
			</svg>
		</div>
	);
}

/** Bar proporsi bersegmen dengan legenda. @param {{ data: { label: string, value: number, color?: string }[], ariaLabel: string }} p */
export function SegBar({ data, ariaLabel }) {
	const total = data.reduce((s, d) => s + d.value, 0) || 1;
	return (
		<div role="img" aria-label={ariaLabel}>
			<div className="flex h-4 overflow-hidden rounded-full bg-surface-2">
				{data.map((d, i) => (
					<span key={d.label} className="block h-full border-r-2 border-surface last:border-r-0" style={{ width: `${(d.value / total) * 100}%`, background: d.color ?? SERIES_COLORS[i % 4] }}></span>
				))}
			</div>
			<ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
				{data.map((d, i) => (
					<li key={d.label} className="inline-flex items-center gap-1.5 tabular-nums">
						<span className="size-2.5 rounded-sm" style={{ background: d.color ?? SERIES_COLORS[i % 4] }}></span>
						{`${d.label} ${d.value}`}
					</li>
				))}
			</ul>
		</div>
	);
}
