import { useState } from 'react';
import { Mail, Lock, User, School } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import Input from '../../lib/components/Input.jsx';
import Checkbox from '../../lib/components/Checkbox.jsx';
import AppLink from '../../lib/components/AppLink.jsx';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useGoto } from '../../lib/utils/navigation.js';

export default function Register() {
	const goto = useGoto();
	const [form, setForm] = useState({ name: '', center: '', email: '', password: '', agree: false });
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

	/** @param {import('react').FormEvent} e */
	async function submit(e) {
		e.preventDefault();
		const next = {};
		if (form.name.trim().length < 3) next.name = t('validation.required');
		if (form.center.trim().length < 3) next.center = t('validation.required');
		if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = t('validation.email');
		if (form.password.length < 8) next.password = t('validation.minPassword', { min: 8 });
		if (!form.agree) next.agree = t('validation.agree');
		setErrors(next);
		if (Object.keys(next).length) return;
		setLoading(true);
		await new Promise((r) => setTimeout(r, 700));
		setLoading(false);
		toast.success(t('auth.register.success'));
		goto(link('/dashboard'));
	}

	return (
		<>
			<title>{`${t('auth.register.title')} · ${t('brand.name')}`}</title>
			<h1 className="text-3xl font-extrabold tracking-tight text-fg">{t('auth.register.title')}</h1>
			<p className="mt-1.5 text-sm text-muted">{t('auth.register.subtitle')}</p>
			<form className="mt-5 grid grid-cols-1 gap-3.5" onSubmit={submit} noValidate>
				<Input label={t('form.fullName')} icon={User} autoComplete="name" required error={errors.name} {...field('name')} />
				<Input label={t('auth.register.center')} icon={School} required error={errors.center} {...field('center')} />
				<Input label={t('form.email')} type="email" icon={Mail} autoComplete="email" required error={errors.email} {...field('email')} />
				<Input label={t('form.password')} type="password" icon={Lock} autoComplete="new-password" required error={errors.password} {...field('password')} />
				<div>
					<Checkbox checked={form.agree} onChange={(e) => setForm((f) => ({ ...f, agree: e.target.checked }))} label={t('auth.register.agree')} />
					{errors.agree && <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.agree}</p>}
				</div>
				<Button type="submit" size="lg" block loading={loading}>
					{t('auth.register.submit')}
				</Button>
			</form>
			<p className="mt-4 text-center text-sm text-muted">
				{t('auth.register.haveAccount')}{' '}
				<AppLink href={link('/login')} className="font-semibold text-primary hover:underline">
					{t('auth.register.login')}
				</AppLink>
			</p>
		</>
	);
}
