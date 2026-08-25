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
  const [email, setEmail] = useState('learner@example.com');
  const [password, setPassword] = useState('demo-pass');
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

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, password, locale })
      });
      const payload = await response.json() as { success?: boolean; error?: string; user?: SessionPayload['user'] };
      if (!response.ok || !payload.success) {
        setMessage(payload.error ?? t('profile.auth.error'));
        setUser(null);
        return;
      }
      setUser(payload.user ?? null);
      setMessage(t('profile.auth.success'));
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

  return (
    <section className="mb-8 rounded-[28px] border border-outline-variant/30 bg-surface-container-low p-5 shadow-sm">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-on-surface-variant">{t('profile.auth.title')}</p>
          <h3 className="mt-2 text-xl font-semibold text-on-surface">{t('profile.auth.subtitle')}</h3>
        </div>
        {user && (
          <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            {user.role === 'admin' ? t('profile.auth.admin') : t('profile.auth.member')}
          </div>
        )}
      </div>

      {message && <p className="mb-4 rounded-2xl bg-surface-container-lowest px-3 py-2 text-sm text-on-surface-variant">{message}</p>}

      {loading ? (
        <p className="text-sm text-on-surface-variant">{t('profile.auth.loading')}</p>
      ) : user ? (
        <div className="space-y-3 rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-4">
          <div>
            <p className="text-sm font-semibold text-on-surface">{user.displayName}</p>
            <p className="text-sm text-on-surface-variant">{user.email}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={handleLogout} className="rounded-2xl bg-surface-container px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-container-high">
              {t('profile.auth.logout')}
            </button>
            {user.role === 'admin' && (
              <a href={localePath(locale, '/admin')} className="rounded-2xl bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary/20">
                {t('profile.auth.adminLink')}
              </a>
            )}
          </div>
        </div>
      ) : (
        <form className="space-y-3" onSubmit={handleLogin}>
          <label className="block text-sm text-on-surface-variant">
            <span className="mb-1 block">{t('profile.auth.email')}</span>
            <input value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" type="email" />
          </label>
          <label className="block text-sm text-on-surface-variant">
            <span className="mb-1 block">{t('profile.auth.password')}</span>
            <input value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" type="password" />
          </label>
          <button type="submit" className="rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:opacity-90">
            {t('profile.auth.login')}
          </button>
          <p className="text-xs text-on-surface-variant">{t('profile.auth.hint')}</p>
        </form>
      )}
    </section>
  );
}
