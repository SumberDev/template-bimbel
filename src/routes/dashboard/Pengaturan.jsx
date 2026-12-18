import { useState } from 'react';
import PageHeader from '../../lib/components/PageHeader.jsx';
import Card from '../../lib/components/Card.jsx';
import Input from '../../lib/components/Input.jsx';
import Button from '../../lib/components/Button.jsx';
import Switch from '../../lib/components/Switch.jsx';
import { theme, useTheme } from '../../lib/stores/theme.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { toast } from '../../lib/stores/toast.js';

export default function Pengaturan() {
	const { mode } = useTheme();
	const [profile, setProfile] = useState({ name: 'Wulan Prameswari', center: 'Bimbel Rawit', phone: '0812-5500-1414' });
	const [notif, setNotif] = useState({ late: true, trial: true, weekly: false });
	const field = (key) => ({ value: profile[key], onChange: (e) => setProfile((p) => ({ ...p, [key]: e.target.value })) });

	return (
		<>
			<title>{`${t('nav.settings')} · ${t('brand.name')}`}</title>
			<PageHeader title={t('nav.settings')} />
			<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
				<Card title={t('settings.profile')}>
					<form
						className="grid grid-cols-1 gap-4 sm:grid-cols-2"
						onSubmit={(e) => {
							e.preventDefault();
							toast.success(t('toast.saved'));
						}}
					>
						<Input label={t('form.fullName')} {...field('name')} />
						<Input label={t('settings.center')} {...field('center')} />
						<Input className="sm:col-span-2" label={t('form.phone')} inputMode="tel" {...field('phone')} />
						<div className="sm:col-span-2">
							<Button type="submit">{t('action.saveChanges')}</Button>
						</div>
					</form>
				</Card>
				<div className="grid grid-cols-1 gap-4">
					<Card title={t('settings.appearance')}>
						<div className="flex flex-wrap gap-2">
							{['light', 'dark', 'system'].map((m) => (
								<Button key={m} variant={mode === m ? 'primary' : 'outline'} size="sm" aria-pressed={mode === m} onClick={() => theme.set(m)}>
									{t(`theme.${m}`)}
								</Button>
							))}
							{['id', 'en'].map((l) => (
								<Button key={l} variant={i18n.locale === l ? 'accent' : 'outline'} size="sm" aria-pressed={i18n.locale === l} onClick={() => i18n.set(l)}>
									{t(`lang.${l}`)}
								</Button>
							))}
						</div>
					</Card>
					<Card title={t('settings.notifications')}>
						<div className="grid grid-cols-1 gap-3">
							<Switch checked={notif.late} onCheckedChange={(v) => setNotif((n) => ({ ...n, late: v }))} label={t('settings.notifLate')} />
							<Switch checked={notif.trial} onCheckedChange={(v) => setNotif((n) => ({ ...n, trial: v }))} label={t('settings.notifTrial')} />
							<Switch checked={notif.weekly} onCheckedChange={(v) => setNotif((n) => ({ ...n, weekly: v }))} label={t('settings.notifWeekly')} />
						</div>
					</Card>
				</div>
			</div>
		</>
	);
}
