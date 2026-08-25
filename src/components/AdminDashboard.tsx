import { useEffect, useState } from 'react';
import { type Locale, localePath, useTranslations } from '../i18n/ui.js';

interface Props {
  locale: Locale;
}

interface AdminUser {
  id: string;
  email: string;
  displayName: string;
  role: 'user' | 'admin';
  locale: string;
  createdAt: string;
}

interface AdminSummary {
  userCount: number;
  todoCount: number;
  adminCount: number;
}

type ViewState =
  | { status: 'loading' }
  | { status: 'signedOut' }
  | { status: 'forbidden' }
  | { status: 'ready'; summary: AdminSummary; users: AdminUser[] };

export default function AdminDashboard({ locale }: Props) {
  const t = useTranslations(locale);
  const [state, setState] = useState<ViewState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const sessionResponse = await fetch('/api/auth');
        const session = (await sessionResponse.json()) as { user: { role: string } | null };
        if (!session.user) {
          if (!cancelled) setState({ status: 'signedOut' });
          return;
        }

        const adminResponse = await fetch('/api/admin');
        if (adminResponse.status === 403) {
          if (!cancelled) setState({ status: 'forbidden' });
          return;
        }
        const payload = (await adminResponse.json()) as { summary: AdminSummary; users: AdminUser[] };
        if (!cancelled) setState({ status: 'ready', summary: payload.summary, users: payload.users });
      } catch {
        if (!cancelled) setState({ status: 'forbidden' });
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [locale]);

  if (state.status === 'loading') {
    return <p className="text-sm text-on-surface-variant">{t('profile.auth.loading')}</p>;
  }

  if (state.status === 'signedOut' || state.status === 'forbidden') {
    return (
      <div className="rounded-2xl border border-dashed border-outline-variant/40 bg-surface-container-lowest p-6 text-center text-sm text-on-surface-variant">
        <p className="mb-3">{t('admin.denied')}</p>
        <a href={localePath(locale, '/profile')} className="font-medium text-primary">
          {t('admin.backToProfile')}
        </a>
      </div>
    );
  }

  const { summary, users } = state;

  const sections = [
    { href: '/admin/lessons', icon: 'menu_book', labelKey: 'admin.nav.lessons' },
    { href: '/admin/situations', icon: 'explore', labelKey: 'admin.nav.situations' },
    { href: '/admin/flashcards', icon: 'style', labelKey: 'admin.nav.flashcards' },
    { href: '/admin/quizzes', icon: 'quiz', labelKey: 'admin.nav.quizzes' }
  ] as const;

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {sections.map((section) => (
          <a
            key={section.href}
            href={localePath(locale, section.href)}
            className="flex flex-col items-center gap-2 rounded-[24px] border border-outline-variant/30 bg-surface-container-low p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="material-symbols-outlined text-2xl text-primary">{section.icon}</span>
            <span className="text-sm font-medium text-on-surface">{t(section.labelKey)}</span>
          </a>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[24px] border border-outline-variant/30 bg-surface-container-low p-5 text-center shadow-sm">
          <p className="text-3xl font-bold text-on-surface">{summary.userCount}</p>
          <p className="text-sm text-on-surface-variant">{t('admin.stats.users')}</p>
        </div>
        <div className="rounded-[24px] border border-outline-variant/30 bg-surface-container-low p-5 text-center shadow-sm">
          <p className="text-3xl font-bold text-on-surface">{summary.todoCount}</p>
          <p className="text-sm text-on-surface-variant">{t('admin.stats.todos')}</p>
        </div>
        <div className="rounded-[24px] border border-outline-variant/30 bg-surface-container-low p-5 text-center shadow-sm">
          <p className="text-3xl font-bold text-on-surface">{summary.adminCount}</p>
          <p className="text-sm text-on-surface-variant">{t('admin.stats.admins')}</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-[24px] border border-outline-variant/30 bg-surface-container-lowest shadow-sm">
        <h3 className="border-b border-outline-variant/20 px-5 py-4 text-sm font-semibold uppercase tracking-widest text-on-surface-variant">
          {t('admin.users.title')}
        </h3>
        <ul className="divide-y divide-outline-variant/20">
          {users.map((user) => (
            <li key={user.id} className="flex items-center justify-between gap-3 px-5 py-3">
              <div>
                <p className="text-sm font-medium text-on-surface">{user.displayName}</p>
                <p className="text-sm text-on-surface-variant">{user.email}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${user.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-surface-container text-on-surface-variant'}`}
              >
                {user.role === 'admin' ? t('profile.auth.admin') : t('profile.auth.member')}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
