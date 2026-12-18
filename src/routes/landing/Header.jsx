/** Navbar landing: menempel, berisi menu, toggle bahasa & tema, tombol daftar, dan tautan kecil Masuk untuk staf. */
import { LogIn } from 'lucide-react';
import Logo from '../../lib/layout/Logo.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import Button from '../../lib/components/Button.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const LINKS = [
	['#layanan', 'landing.nav.services'],
	['#galeri', 'landing.nav.gallery'],
	['#ulasan', 'landing.nav.reviews'],
	['#lokasi', 'landing.nav.visit'],
	['#faq', 'landing.nav.faq']
];

/** @param {{ onBook: () => void }} props */
export default function Header({ onBook }) {
	return (
		<header className="sticky top-0 z-40 border-b-2 border-ink bg-page/95 backdrop-blur">
			<div className="mx-auto flex h-16 max-w-7xl items-center gap-1 px-3 sm:gap-2 sm:px-6">
				<Logo className="mr-auto min-w-0 shrink [&>span:last-child]:hidden sm:[&>span:last-child]:inline" />
				<nav aria-label={t('a11y.mainNav')} className="hidden items-center gap-1 lg:flex">
					{LINKS.map(([href, key]) => (
						<a key={href} href={href} className="inline-flex h-10 items-center rounded-full px-3.5 text-sm font-semibold text-fg transition hover:bg-surface-2">
							{t(key)}
						</a>
					))}
				</nav>
				<LangToggle />
				<ThemeToggle />
				<Button size="sm" onClick={onBook} className="!h-10 px-3.5 sm:px-5">
					<span className="sm:hidden">{t('landing.nav.bookShort')}</span>
					<span className="hidden sm:inline">{t('landing.nav.book')}</span>
				</Button>
				<AppLink href={link('/login')} className="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-muted transition hover:bg-surface-2 hover:text-fg" title={t('landing.nav.staffTitle')}>
					<LogIn className="size-4" aria-hidden="true" />
					<span>{t('landing.nav.login')}</span>
				</AppLink>
			</div>
		</header>
	);
}
