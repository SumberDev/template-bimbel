/** Logo + nama usaha (teks dari i18n `brand.name`). Tiga garis lengkung = racing stripes. */
import AppLink from '../components/AppLink.jsx';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

/** @param {{ href?: string, compact?: boolean, className?: string, onBar?: boolean }} props */
export default function Logo({ href = link('/'), compact = false, className = '', onBar = false }) {
	return (
		<AppLink href={href} className={`flex min-w-0 items-center gap-2.5 font-display font-extrabold tracking-tight ${onBar ? 'text-bar-fg' : 'text-fg'} ${className}`}>
			<LogoMark className="size-10 shrink-0" />
			<span className={`truncate text-xl leading-none ${compact ? 'sr-only' : ''}`}>{t('brand.name')}</span>
		</AppLink>
	);
}

/** @param {{ className?: string }} props */
export function LogoMark({ className = '' }) {
	return (
		<svg viewBox="0 0 32 32" className={className} aria-hidden="true">
			<rect width="32" height="32" rx="10" fill="#c0392f" stroke="#3b2418" strokeWidth="1.5" />
			<path d="M5 25C5 14 12 7 27 7" fill="none" stroke="#fbf3df" strokeWidth="3" strokeLinecap="round" />
			<path d="M5 29C5 21 10 16 27 16" fill="none" stroke="#f0c75a" strokeWidth="3" strokeLinecap="round" />
			<path d="M9 30C9 25 13 21 27 21" fill="none" stroke="#3b2418" strokeWidth="3" strokeLinecap="round" />
		</svg>
	);
}
