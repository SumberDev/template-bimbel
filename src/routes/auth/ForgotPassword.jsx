import { useState } from 'react';
import { Mail, MailCheck } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

export default function ForgotPassword() {
	const [email, setEmail] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);
	const [sent, setSent] = useState(false);

	/** @param {import('react').FormEvent} e */
	async function submit(e) {
		e.preventDefault();
		if (!/^\S+@\S+\.\S+$/.test(email)) {
			setError(t('validation.email'));
			return;
		}
		setError('');
		setLoading(true);
		await new Promise((r) => setTimeout(r, 700));
		setLoading(false);
		setSent(true);
	}

	return (
		<>
			<title>{`${t('auth.forgot.title')} · ${t('brand.name')}`}</title>
			{sent ? (
				<div className="text-center">
					<span className="mx-auto grid size-14 place-items-center rounded-full border-2 border-ink bg-accent text-accent-fg">
						<MailCheck className="size-7" aria-hidden="true" />
					</span>
					<h1 className="mt-4 text-2xl font-extrabold">{t('auth.forgot.sentTitle')}</h1>
					<p className="mt-2 text-sm text-muted">{t('auth.forgot.sentText', { email })}</p>
					<Button href={link('/login')} variant="outline" className="mt-5" block>
						{t('auth.forgot.back')}
					</Button>
				</div>
			) : (
				<>
					<h1 className="text-3xl font-extrabold tracking-tight text-fg">{t('auth.forgot.title')}</h1>
					<p className="mt-1.5 text-sm text-muted">{t('auth.forgot.subtitle')}</p>
					<form className="mt-5 grid grid-cols-1 gap-4" onSubmit={submit} noValidate>
						<Input label={t('form.email')} type="email" icon={Mail} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required error={error} />
						<Button type="submit" size="lg" block loading={loading}>
							{t('auth.forgot.submit')}
						</Button>
					</form>
					<p className="mt-4 text-center text-sm">
						<AppLink href={link('/login')} className="font-semibold text-primary hover:underline">
							{t('auth.forgot.back')}
						</AppLink>
					</p>
				</>
			)}
		</>
	);
}
