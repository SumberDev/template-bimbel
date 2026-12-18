/** Halaman masuk panel admin: ilustrasi ruang belajar penuh layar, form di panel solid yang menempel di pojok kiri bawah. */
import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import Logo from '../../lib/layout/Logo.jsx';
import ThemeToggle from '../../lib/layout/ThemeToggle.jsx';
import LangToggle from '../../lib/layout/LangToggle.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { ClassroomScene } from '../../lib/art/index.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function AuthLayout() {
	return (
		<div className="relative min-h-dvh bg-page md:overflow-hidden">
			<div className="relative h-44 overflow-hidden border-b-2 border-ink md:absolute md:inset-0 md:h-auto md:border-b-0">
				<ClassroomScene className="size-full" />
			</div>

			<header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-3 sm:p-5">
				<div className="rounded-full border-2 border-ink bg-surface px-3 py-1.5">
					<Logo />
				</div>
				<div className="flex items-center gap-0.5 rounded-full border-2 border-ink bg-surface p-0.5 text-fg">
					<LangToggle />
					<ThemeToggle />
				</div>
			</header>

			<main id="main" className="relative z-10 -mt-6 rounded-t-[28px] border-t-2 border-ink bg-surface px-5 py-7 min-h-[calc(100dvh-10.5rem)] md:absolute md:bottom-6 md:left-6 md:mt-0 md:min-h-0 md:max-h-[calc(100dvh-6.5rem)] md:w-[27rem] md:overflow-y-auto md:rounded-[var(--radius-card)] md:border-2 md:p-7 md:shadow-[6px_7px_0_var(--ink)]">
				<Suspense fallback={null}>
					<Outlet />
				</Suspense>
				<div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t-2 border-line pt-4 text-xs text-muted">
					<AppLink href={link('/')} className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-fg hover:text-primary">
						<ArrowLeft className="size-4" aria-hidden="true" />
						{t('auth.backToSite')}
					</AppLink>
					<p>{t('auth.demoNote')}</p>
				</div>
			</main>
		</div>
	);
}
