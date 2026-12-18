/**
 * Kartu konten. title/description berupa teks yang sudah diterjemahkan.
 * <Card title={translate('x')} description={translate('y')} actions={<Button ...>...</Button>}> isi </Card>
 * @param {{ title?: string, description?: string, padded?: boolean, className?: string, actions?: import('react').ReactNode, children?: import('react').ReactNode, [key: string]: any }} props
 */
export default function Card({ title, description, padded = true, className = '', actions, children, ...rest }) {
	return (
		<section className={`min-w-0 rounded-[var(--radius-card)] border-2 border-line bg-surface ${className}`} {...rest}>
			{(title || actions) && (
				<header className={`flex flex-wrap items-start justify-between gap-3 px-5 pt-5 ${padded ? '' : 'pb-4'}`}>
					<div className="min-w-0">
						{title && <h2 className="text-base font-bold text-fg">{title}</h2>}
						{description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
					</div>
					{actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
				</header>
			)}
			<div className={padded ? 'p-5' : ''}>{children}</div>
		</section>
	);
}
