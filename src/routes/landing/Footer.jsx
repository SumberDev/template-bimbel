import Logo from '../../lib/layout/Logo.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function Footer() {
	return (
		<footer className="border-t-2 border-ink bg-surface-2">
			<div className="stripe-rule !h-[10px] !rounded-none" aria-hidden="true"></div>
			<div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
				<div className="min-w-0 sm:col-span-2 lg:col-span-1">
					<Logo />
					<p className="mt-3 max-w-xs text-sm text-muted">{t('landing.footer.tagline')}</p>
				</div>
				<div>
					<h2 className="text-base font-bold">{t('landing.footer.address')}</h2>
					<p className="mt-2 text-sm text-fg/85">{t('landing.visit.address')}</p>
				</div>
				<div>
					<h2 className="text-base font-bold">{t('landing.footer.hours')}</h2>
					<p className="mt-2 text-sm text-fg/85">{t('landing.footer.hoursText')}</p>
				</div>
				<div>
					<h2 className="text-base font-bold">{t('landing.footer.contact')}</h2>
					<p className="mt-2 text-sm text-fg/85 tabular-nums">0812-5500-1414</p>
					<p className="text-sm text-fg/85">{t('landing.footer.email')}</p>
					<p className="mt-1 text-sm text-fg/85">{t('landing.footer.social')}</p>
				</div>
			</div>
			<div className="border-t-2 border-line">
				<div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-muted sm:px-6">
					<p>{t('landing.footer.copy')}</p>
					<div className="flex flex-wrap items-center gap-x-4">
						<AppLink href={link('/login')} className="inline-flex min-h-10 items-center font-semibold hover:text-fg">
							{t('landing.footer.staff')}
						</AppLink>
						<a href="https://sumberdev.com" rel="noopener" className="inline-flex min-h-10 items-center font-semibold hover:text-fg">
							{t('landing.footer.credit')}
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
