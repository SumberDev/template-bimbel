/** Tombol terang/gelap. data-testid="theme-toggle" WAJIB dipertahankan (dipakai QA). */
import { Sun, Moon } from 'lucide-react';
import { theme, useTheme } from '../stores/theme.js';
import { t } from '../i18n/index.js';

/** @param {{ className?: string }} props */
export default function ThemeToggle({ className = '' }) {
	const { dark } = useTheme();
	const label = dark ? t('theme.toLight') : t('theme.toDark');
	return (
		<button
			type="button"
			data-testid="theme-toggle"
			className={`grid size-10 shrink-0 place-items-center rounded-full transition hover:bg-black/10 dark:hover:bg-white/10 ${className}`}
			aria-label={label}
			title={label}
			onClick={() => theme.toggle()}
		>
			<Sun className="size-5 dark:hidden" aria-hidden="true" />
			<Moon className="hidden size-5 dark:block" aria-hidden="true" />
		</button>
	);
}
