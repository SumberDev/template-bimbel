/** Tombol ID/EN. data-testid="lang-toggle" WAJIB dipertahankan (dipakai QA). */
import { i18n, t } from '../i18n/index.js';

/** @param {{ className?: string }} props */
export default function LangToggle({ className = '' }) {
	return (
		<button
			type="button"
			data-testid="lang-toggle"
			className={`inline-flex h-10 min-w-10 shrink-0 items-center justify-center rounded-full px-2.5 text-sm font-bold tracking-wide transition hover:bg-black/10 dark:hover:bg-white/10 ${className}`}
			aria-label={t('lang.switch')}
			title={t('lang.switch')}
			onClick={() => i18n.toggle()}
		>
			<span aria-hidden="true">{t('lang.other')}</span>
		</button>
	);
}
