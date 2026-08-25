import { useEffect, useState, type FormEvent } from 'react';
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
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [user, setUser] = useState<SessionPayload['user'] | null>(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadSession() {
    setLoading(true);
    try {
      const response = await fetch('/api/auth', { method: 'GET' });
      const payload = (await response.json()) as SessionPayload;
      setUser(payload.user ?? null);
      setMessage('');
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    try {
      const endpoint = mode === 'signup' ? '/api/signup' : '/api/auth';
      const body = mode === 'signup' ? { email, password, displayName, locale } : { email, password, locale };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body)
      });
      const payload = await response.json() as { success?: boolean; error?: string; user?: SessionPayload['user'] };
      if (!response.ok || !payload.success) {
        setMessage(payload.error ?? t('profile.auth.error'));
        setUser(null);
        return;
      }
      setUser(payload.user ?? null);
      setMessage(mode === 'signup' ? t('profile.auth.signupSuccess') : t('profile.auth.success'));
      window.dispatchEvent(new CustomEvent('sawatdi:auth-changed'));
    } catch {
      setMessage(t('profile.auth.error'));
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch('/api/auth', { method: 'DELETE' });
      setUser(null);
      setMessage(t('profile.auth.loggedOut'));
      window.dispatchEvent(new CustomEvent('sawatdi:auth-changed'));
    } catch {
      setMessage(t('profile.auth.error'));
    } finally {
      setLoading(false);
    }
  }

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

        {message && <p className="mt-4 rounded-2xl bg-surface-container-lowest px-3 py-2 text-sm text-on-surface-variant">{message}</p>}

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

      {message && <p className="mb-4 rounded-2xl bg-surface-container-lowest px-3 py-2 text-sm text-on-surface-variant">{message}</p>}

      <form className="space-y-3" onSubmit={handleSubmit}>
        {mode === 'signup' && (
          <label className="block text-sm text-on-surface-variant">
            <span className="mb-1 block">{t('profile.auth.displayName')}</span>
            <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder={t('profile.auth.displayNamePlaceholder')} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" type="text" autoComplete="name" required minLength={2} />
          </label>
        )}
        <label className="block text-sm text-on-surface-variant">
          <span className="mb-1 block">{t('profile.auth.email')}</span>
          <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('profile.auth.emailPlaceholder')} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" type="email" autoComplete="email" required />
        </label>
        <label className="block text-sm text-on-surface-variant">
          <span className="mb-1 block">{t('profile.auth.password')}</span>
          <input value={password} onChange={(event) => setPassword(event.target.value)} placeholder={t('profile.auth.passwordPlaceholder')} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required minLength={6} />
        </label>
        <button type="submit" className="rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:opacity-90">
          {mode === 'signup' ? t('profile.auth.signup') : t('profile.auth.login')}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode(mode === 'signup' ? 'login' : 'signup');
            setMessage('');
          }}
          className="block text-sm font-medium text-primary hover:underline"
        >
          {mode === 'signup' ? t('profile.auth.toggleToLogin') : t('profile.auth.toggleToSignup')}
        </button>
      </form>
    </section>
  );
}
