/**
 * Kerangka panel admin: bar atas (tab modul) + sidebar sub-menu + konten lebar penuh.
 * Halaman anak dirender lewat <Outlet /> (dibungkus Suspense karena halaman dashboard di-lazy-load).
 */
import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';

export default function AppShell() {
	const { pathname, search, hash } = useLocation();

	// Tutup drawer mobile setiap pindah halaman atau filter.
	useEffect(() => {
		ui.closeMobile();
	}, [pathname, search, hash]);

	// Gulir ke anchor (#papan, #tren) setelah halaman siap.
	useEffect(() => {
		if (!hash) {
			window.scrollTo({ top: 0 });
			return;
		}
		const id = hash.slice(1);
		const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
		return () => clearTimeout(timer);
	}, [pathname, hash]);

	useEffect(() => {
		const onKey = (e) => {
			if (e.key === 'Escape' && ui.mobileOpen) ui.closeMobile();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, []);

	return (
		<>
			<a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-[300%] rounded-full bg-primary px-4 py-2 text-primary-fg focus:translate-y-0">
				{t('a11y.skipToContent')}
			</a>
			<Navbar />
			<div className="flex min-h-[calc(100dvh-71px)]">
				<Sidebar />
				<main id="main" className="min-w-0 flex-1 scroll-mt-20 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
					<div className="w-full">
						<Suspense fallback={null}>
							<Outlet />
						</Suspense>
					</div>
				</main>
			</div>
		</>
	);
}
