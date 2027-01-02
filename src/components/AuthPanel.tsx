import ForgotPassword from './ForgotPassword.js';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgetProgress, syncProgress } from '../stores/progress.js';
import { LoginSchema, SignupSchema, type AuthInput } from '../lib/validations/auth.js';
import { type Locale, localePath, useTranslations } from '../i18n/ui.js';

interface Props {
  locale: Locale;
}

interface SessionPayload {
  user: {
    id: string;
    email: string;
    displayName: string;
    role: 'user' | 'admin';
    locale: string;
  } | null;
}

export default function AuthPanel({ locale }: Props) {
  const t = useTranslations(locale);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [user, setUser] = useState<SessionPayload['user'] | null>(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [google, setGoogle] = useState(false);
  const [canReset, setCanReset] = useState(false);
  const { register, handleSubmit, clearErrors, formState: { errors, isSubmitting } } = useForm<AuthInput>({
    defaultValues: { email: '', password: '', displayName: '' },
    resolver: zodResolver(mode === 'signup' ? SignupSchema : LoginSchema)
  });

  async function loadSession() {
    setLoading(true);
    try {
      const response = await fetch('/api/auth', { method: 'GET' });
      const payload = (await response.json()) as SessionPayload & { google?: boolean; reset?: boolean };
      setUser(payload.user ?? null);
      setGoogle(payload.google === true);
      setCanReset(payload.reset === true);
      const failed = new URLSearchParams(window.location.search).get('auth') === 'google-failed';
      setMessage(failed ? t('profile.auth.googleFailed') : '');
    } catch {
      setUser(null);
      setMessage(t('profile.auth.error'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadSession();
  }, [locale]);

  async function submit(values: AuthInput): Promise<void> {
    setMessage('');
    try {
      const response = await fetch(mode === 'signup' ? '/api/signup' : '/api/auth', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values)
      });
      const payload = (await response.json()) as { success?: boolean; error?: string; user?: SessionPayload['user'] };
      if (!response.ok || !payload.success) {
        const known = ['wrong', 'taken', 'locked'].includes(payload.error ?? '');
        setMessage(t(known ? `profile.auth.${payload.error}` : 'profile.auth.error'));
        return;
      }
      await syncProgress();
      setUser(payload.user ?? null);
      setMessage(mode === 'signup' ? t('profile.auth.signupSuccess') : t('profile.auth.success'));
      window.dispatchEvent(new CustomEvent('sawatdi:auth-changed'));
    } catch {
      setMessage(t('profile.auth.error'));
    }
  }

  async function handleLogout() {
    setLoading(true);
    try {
      await syncProgress();
      await fetch('/api/auth', { method: 'DELETE' });
      forgetProgress();
      setUser(null);
      setMessage(t('profile.auth.loggedOut'));
      window.dispatchEvent(new CustomEvent('sawatdi:auth-changed'));
    } catch {
      setMessage(t('profile.auth.error'));
    } finally {
      setLoading(false);
    }
  }

  const field = (name: keyof AuthInput, type: string, autoComplete: string, placeholder: string) => (
    <label className="block text-sm text-on-surface-variant">
      <span className="mb-1 block">{t(`profile.auth.${name}`)}</span>
      <input {...register(name)} type={type} autoComplete={autoComplete} placeholder={placeholder} aria-invalid={errors[name] ? true : undefined} className="min-h-[44px] w-full rounded-2xl border border-outline-variant bg-surface px-3 text-base text-on-surface outline-none focus:border-primary" />
      {errors[name] && <span role="alert" className="mt-1 block text-sm font-medium text-error">{t(`profile.auth.invalid.${name}`)}</span>}
    </label>
  );

  if (loading) {
    return (
      <section className="mb-8 rounded-[28px] border border-outline-variant/30 bg-surface-container-low p-5 shadow-sm">
        <p className="text-sm text-on-surface-variant">{t('profile.auth.loading')}</p>
      </section>
    );
  }

  if (user) {
    return (
      <section className="mb-8 rounded-[28px] border border-outline-variant/30 bg-surface-container-low p-6 shadow-sm">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:gap-4 sm:text-left">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary text-3xl font-bold text-on-primary">
            {user.displayName.trim().charAt(0).toUpperCase() || '?'}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-on-surface">{user.displayName}</h2>
            <p className="text-sm text-on-surface-variant">{user.email}</p>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            {user.role === 'admin' ? t('profile.auth.admin') : t('profile.auth.member')}
          </span>
        </div>

        <p className="mt-4 text-sm text-on-surface-variant">{t('profile.auth.saved')}</p>

        {message && <p role="status" className="mt-4 rounded-2xl bg-surface-container-lowest px-3 py-2 text-sm text-on-surface-variant">{message}</p>}

        <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
          <button type="button" onClick={handleLogout} className="rounded-full bg-surface-container px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-container-high">
            {t('profile.auth.logout')}
          </button>
          {user.role === 'admin' && (
            <a href={localePath(locale, '/admin')} className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary/20">
              {t('profile.auth.adminLink')}
            </a>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="mb-8 rounded-[28px] border border-outline-variant/30 bg-surface-container-low p-5 shadow-sm">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.3em] text-on-surface-variant">{t('profile.auth.title')}</p>
        <h3 className="mt-2 text-xl font-semibold text-on-surface">
          {mode === 'signup' ? t('profile.auth.signupSubtitle') : t('profile.auth.subtitle')}
        </h3>
      </div>

      <p className="mb-4 text-sm text-on-surface-variant">{t('profile.auth.guest')}</p>
      {message && <p role="status" className="mb-4 rounded-2xl bg-surface-container-lowest px-3 py-2 text-sm">{message}</p>}

      {google && (
        <>
          <a href={`/api/auth/google?locale=${locale}`} data-astro-reload className="flex min-h-[48px] items-center justify-center rounded-2xl border border-outline-variant bg-surface-container-lowest px-4 text-sm font-semibold text-on-surface transition-transform active:scale-95">
            {t('profile.auth.google')}
          </a>
          <p className="my-3 text-center text-xs text-on-surface-variant">{t('profile.auth.or')}</p>
        </>
      )}

      <form className="space-y-3" noValidate onSubmit={handleSubmit(submit)}>
        {mode === 'signup' && field('displayName', 'text', 'name', t('profile.auth.displayNamePlaceholder'))}
        {field('email', 'email', 'email', t('profile.auth.emailPlaceholder'))}
        {field('password', 'password', mode === 'signup' ? 'new-password' : 'current-password', mode === 'signup' ? t('profile.auth.passwordPlaceholder') : '')}
        {mode === 'signup' && (
          <p className="text-sm text-on-surface-variant">
            {t('legal.accept')} <a className="underline" href={localePath(locale, '/terms')}>{t('terms.title')}</a> {t('legal.and')}{' '}
            <a className="underline" href={localePath(locale, '/privacy')}>{t('privacy.title')}</a>.
          </p>
        )}
        <button type="submit" disabled={isSubmitting} className="min-h-[48px] w-full rounded-2xl bg-primary px-4 text-sm font-semibold text-on-primary transition-transform active:scale-95 disabled:opacity-60">
          {mode === 'signup' ? t('profile.auth.signup') : t('profile.auth.login')}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode(mode === 'signup' ? 'login' : 'signup');
            setMessage('');
            clearErrors();
          }}
          className="block min-h-[44px] text-sm font-medium text-on-primary-container underline dark:text-inherit"
        >
          {mode === 'signup' ? t('profile.auth.toggleToLogin') : t('profile.auth.toggleToSignup')}
        </button>
      </form>
      {canReset && mode === 'login' && <ForgotPassword locale={locale} />}
    </section>
  );
}
