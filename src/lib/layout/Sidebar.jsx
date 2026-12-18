/**
 * Sidebar sub-menu modul aktif. Desktop: bisa diciutkan jadi rel ikon. Mobile/tablet (< 1024px): drawer berisi semua modul.
 * data-testid="sidebar" + data-state WAJIB dipertahankan (dipakai QA).
 */
import { useLocation } from 'react-router';
import { X, LogOut, Globe } from 'lucide-react';
import { LogoMark } from './Logo.jsx';
import AppLink from '../components/AppLink.jsx';
import { NAV, TABS, subHref } from '../config/nav.js';
import { ui, useUi } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link, stripBase } from '../utils/paths.js';

export default function Sidebar() {
	const { pathname, search, hash } = useLocation();
	const { desktop, mobileOpen, sidebarState } = useUi();
	const current = stripBase(pathname);
	const isModule = (href) => (href === '/dashboard' ? current === href : current === href || current.startsWith(`${href}/`));
	const active = NAV.find((n) => isModule(n.href)) ?? NAV[0];
	const params = new URLSearchParams(search);

	/** @param {import('../config/nav.js').SubItem} sub */
	const subActive = (sub) => {
		if (sub.hash) return hash === `#${sub.hash}`;
		const entries = Object.entries(sub.q ?? {});
		if (entries.length === 0) return [...params.keys()].length === 0 && !hash;
		return entries.every(([k, v]) => params.get(k) === v);
	};

	return (
		<>
			{mobileOpen && !desktop && (
				<button type="button" className="fixed inset-0 z-40 bg-black/50 lg:hidden" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}></button>
			)}

			<aside
				id="app-sidebar"
				data-testid="sidebar"
				data-state={sidebarState}
				inert={!desktop && !mobileOpen}
				aria-label={t('a11y.sidebar')}
				className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r-2 border-ink bg-surface transition-[translate,width] duration-200 ease-out ${
					mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
				} lg:sticky lg:top-[71px] lg:z-20 lg:h-[calc(100dvh-71px)] lg:w-60 lg:shrink-0 lg:translate-x-0 lg:border-r-2 lg:border-line lg:shadow-none lg:sidebar-collapsed:w-[4.5rem]`}
			>
				<div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b-2 border-line px-4 lg:hidden">
					<span className="flex items-center gap-2.5 font-display text-lg font-extrabold">
						<LogoMark className="size-9" />
						{t('brand.name')}
					</span>
					<button type="button" className="grid size-10 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg" aria-label={t('a11y.closeMenu')} onClick={() => ui.closeMobile()}>
						<X className="size-5" aria-hidden="true" />
					</button>
				</div>

				<nav className="flex-1 overflow-y-auto px-3 py-4" aria-label={t('a11y.subNav')}>
					<ul className="mb-4 grid grid-cols-1 gap-1 border-b-2 border-line pb-4 lg:hidden">
						{TABS.map((item) => {
							const Icon = item.icon;
							const on = isModule(item.href);
							return (
								<li key={item.href}>
									<AppLink
										href={link(item.href)}
										aria-current={on ? 'page' : undefined}
										className={`flex h-11 items-center gap-3 rounded-full px-4 text-sm font-semibold ${on ? 'bg-primary text-primary-fg' : 'text-fg hover:bg-surface-2'}`}
									>
										<Icon className="size-[18px] shrink-0" aria-hidden="true" />
										{t(item.label)}
									</AppLink>
								</li>
							);
						})}
					</ul>

					<p className="mb-2 flex items-center gap-2 px-3 font-display text-base font-extrabold text-fg lg:sidebar-collapsed:hidden">
						<span className="h-3 w-1.5 rounded-full bg-primary"></span>
						<span className="truncate">{t(active.label)}</span>
					</p>
					<ul className="grid grid-cols-1 gap-1">
						{active.sub.map((sub) => {
							const on = subActive(sub);
							const Icon = sub.icon;
							return (
								<li key={sub.label}>
									<AppLink
										href={link(subHref(active, sub))}
										title={t(sub.label)}
										aria-current={on ? 'page' : undefined}
										className={`flex h-11 items-center gap-3 rounded-2xl px-3.5 text-sm font-medium transition lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0 ${
											on ? 'bg-accent text-accent-fg font-semibold' : 'text-muted hover:bg-surface-2 hover:text-fg'
										}`}
									>
										<Icon className="size-[18px] shrink-0" aria-hidden="true" />
										<span className="min-w-0 flex-1 truncate lg:sidebar-collapsed:sr-only">{t(sub.label)}</span>
									</AppLink>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="shrink-0 border-t-2 border-line p-3">
					<AppLink href={link('/')} title={t('navbar.website')} className="flex h-11 items-center gap-3 rounded-2xl px-3.5 text-sm font-medium text-muted hover:bg-surface-2 hover:text-fg lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0">
						<Globe className="size-[18px] shrink-0" aria-hidden="true" />
						<span className="truncate lg:sidebar-collapsed:sr-only">{t('navbar.website')}</span>
					</AppLink>
					<AppLink href={link('/login')} title={t('navbar.logout')} className="flex h-11 items-center gap-3 rounded-2xl px-3.5 text-sm font-medium text-muted hover:bg-surface-2 hover:text-fg lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0">
						<LogOut className="size-[18px] shrink-0" aria-hidden="true" />
						<span className="truncate lg:sidebar-collapsed:sr-only">{t('navbar.logout')}</span>
					</AppLink>
				</div>
			</aside>
		</>
	);
}
