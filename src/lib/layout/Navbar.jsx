/** Bar atas panel admin: logo, tab modul, alat. data-testid="sidebar-toggle" WAJIB dipertahankan (dipakai QA). */
import { useLocation } from 'react-router';
import { PanelLeftClose, PanelLeftOpen, Menu, ExternalLink } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import LangToggle from './LangToggle.jsx';
import Logo from './Logo.jsx';
import AppLink from '../components/AppLink.jsx';
import { TABS } from '../config/nav.js';
import { ui, useUi } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link, stripBase } from '../utils/paths.js';
import { initials } from '../utils/format.js';

const userName = 'Wulan Prameswari';

export default function Navbar() {
	const { desktop, collapsed, mobileOpen } = useUi();
	const { pathname } = useLocation();
	const current = stripBase(pathname);
	const isActive = (href) => (href === '/dashboard' ? current === href : current === href || current.startsWith(`${href}/`));

	return (
		<header className="sticky top-0 z-30 shrink-0 bg-bar text-bar-fg">
			<div className="flex h-16 items-center gap-1.5 px-3 sm:gap-2 sm:px-5">
				<button
					type="button"
					data-testid="sidebar-toggle"
					className="grid size-10 shrink-0 place-items-center rounded-full transition hover:bg-black/10 dark:hover:bg-white/10"
					aria-controls="app-sidebar"
					aria-expanded={desktop ? !collapsed : mobileOpen}
					aria-label={t('a11y.toggleSidebar')}
					onClick={() => ui.toggleSidebar()}
				>
					<Menu className="size-5 lg:hidden" aria-hidden="true" />
					<PanelLeftClose className="hidden size-5 lg:block lg:sidebar-collapsed:hidden" aria-hidden="true" />
					<PanelLeftOpen className="hidden size-5 lg:sidebar-collapsed:block" aria-hidden="true" />
				</button>

				<Logo href={link('/dashboard')} onBar className="mr-1 min-w-0 shrink [&>span:last-child]:hidden sm:[&>span:last-child]:inline xl:mr-4" />

				<nav aria-label={t('a11y.mainNav')} className="ml-1 hidden min-w-0 flex-1 items-center gap-1 lg:flex">
					{TABS.map((item) => {
						const active = isActive(item.href);
						const Icon = item.icon;
						return (
							<AppLink
								key={item.href}
								href={link(item.href)}
								aria-current={active ? 'page' : undefined}
								className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition xl:px-4 ${
									active ? 'bg-[var(--cream)] text-ink shadow-[0_2px_0_var(--color-accent-400)]' : 'hover:bg-black/10 dark:hover:bg-white/10'
								}`}
							>
								<Icon className="size-4 shrink-0" aria-hidden="true" />
								{t(item.label)}
							</AppLink>
						);
					})}
				</nav>
				<div className="flex-1 lg:hidden"></div>

				<div className="flex shrink-0 items-center gap-0.5">
					<AppLink href={link('/')} className="hidden size-10 place-items-center rounded-full transition hover:bg-black/10 xl:grid dark:hover:bg-white/10" aria-label={t('navbar.website')} title={t('navbar.website')}>
						<ExternalLink className="size-[18px]" aria-hidden="true" />
					</AppLink>
					<LangToggle />
					<ThemeToggle />
					<AppLink
						href={link('/dashboard/pengaturan')}
						className="ml-1 grid size-10 place-items-center rounded-full border-2 border-bar-fg/70 bg-accent text-sm font-bold text-accent-fg"
						aria-label={t('navbar.profile')}
						title={userName}
					>
						{initials(userName)}
					</AppLink>
				</div>
			</div>
			<div className="stripe-rule !h-[7px] !rounded-none" aria-hidden="true"></div>
		</header>
	);
}
