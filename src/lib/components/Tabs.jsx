/** Tab pil sederhana (tombol radio). @param {{ value: string, onChange: (v: string) => void, items: { value: string, label: string }[], ariaLabel: string }} p */
export default function Tabs({ value, onChange, items, ariaLabel }) {
	return (
		<div role="radiogroup" aria-label={ariaLabel} className="inline-flex rounded-full border-2 border-line bg-surface-2 p-1">
			{items.map((it) => (
				<button
					key={it.value}
					type="button"
					role="radio"
					aria-checked={value === it.value}
					onClick={() => onChange(it.value)}
					className={`h-9 rounded-full px-4 text-sm font-semibold transition ${value === it.value ? 'bg-primary text-primary-fg' : 'text-muted hover:text-fg'}`}
				>
					{it.label}
				</button>
			))}
		</div>
	);
}
