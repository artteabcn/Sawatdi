import { useEffect, useState } from 'react';
import { type Locale, localePath, useTranslations } from '../i18n/ui.js';

interface Props {
  locale: Locale;
}

interface Situation {
  id: string;
  icon: string;
  title: string;
  moduleCount: number;
  sortOrder: number;
}

type SituationForm = Omit<Situation, 'id'>;

const emptyForm: SituationForm = { icon: '', title: '', moduleCount: 1, sortOrder: 0 };

type ViewState = { status: 'loading' } | { status: 'signedOut' } | { status: 'forbidden' } | { status: 'ready' };

export default function SituationsManager({ locale }: Props) {
  const t = useTranslations(locale);
  const [state, setState] = useState<ViewState>({ status: 'loading' });
  const [situations, setSituations] = useState<Situation[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<SituationForm | null>(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      const sessionResponse = await fetch('/api/auth');
      const session = (await sessionResponse.json()) as { user: { role: string } | null };
      if (!session.user) {
        setState({ status: 'signedOut' });
        return;
      }
      const response = await fetch('/api/situations');
      if (response.status === 403) {
        setState({ status: 'forbidden' });
        return;
      }
      const payload = (await response.json()) as { situations: Situation[] };
      setSituations(payload.situations);
      setState({ status: 'ready' });
    } catch {
      setState({ status: 'forbidden' });
    }
  }

  useEffect(() => {
    void load();
  }, [locale]);

  function startCreate() {
    setEditingId('new');
    setForm({ ...emptyForm, sortOrder: situations.length });
    setError('');
  }

  function startEdit(situation: Situation) {
    setEditingId(situation.id);
    const { id, ...rest } = situation;
    setForm(rest);
    setError('');
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(null);
    setError('');
  }

  async function submit() {
    if (!form) return;
    setError('');
    try {
      const isNew = editingId === 'new';
      const response = await fetch('/api/situations', {
        method: isNew ? 'POST' : 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(isNew ? form : { id: editingId, ...form })
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error ?? t('admin.content.error'));
        return;
      }
      cancelEdit();
      void load();
    } catch {
      setError(t('admin.content.error'));
    }
  }

  async function remove(id: string) {
    if (!window.confirm(t('admin.content.confirmDelete'))) return;
    try {
      await fetch('/api/situations', {
        method: 'DELETE',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id })
      });
      void load();
    } catch {
      setError(t('admin.content.error'));
    }
  }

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <a href={localePath(locale, '/admin')} className="text-sm font-medium text-primary hover:underline">
          {t('admin.backToDashboard')}
        </a>
        {!form && (
          <button type="button" onClick={startCreate} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:opacity-90">
            {t('admin.situations.add')}
          </button>
        )}
      </div>

      {error && <p className="rounded-2xl bg-surface-container-lowest px-3 py-2 text-sm text-error">{error}</p>}

      {form ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
          className="space-y-4 rounded-[24px] border border-outline-variant/30 bg-surface-container-low p-5 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.situations.icon')}</span>
              <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} required placeholder="restaurant" className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.situations.fieldTitle')}</span>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.situations.moduleCount')}</span>
              <input type="number" min={0} value={form.moduleCount} onChange={(e) => setForm({ ...form, moduleCount: Number(e.target.value) })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.situations.sortOrder')}</span>
              <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
          </div>
          <p className="text-xs text-on-surface-variant">{t('admin.situations.iconHint')}</p>

          <div className="flex gap-2">
            <button type="submit" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:opacity-90">
              {t('admin.content.save')}
            </button>
            <button type="button" onClick={cancelEdit} className="rounded-full bg-surface-container px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-container-high">
              {t('admin.content.cancel')}
            </button>
          </div>
        </form>
      ) : (
        <section className="overflow-hidden rounded-[24px] border border-outline-variant/30 bg-surface-container-lowest shadow-sm">
          {situations.length === 0 ? (
            <p className="p-5 text-sm text-on-surface-variant">{t('admin.situations.empty')}</p>
          ) : (
            <ul className="divide-y divide-outline-variant/20">
              {situations.map((situation) => (
                <li key={situation.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">{situation.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-on-surface">{situation.title}</p>
                      <p className="text-sm text-on-surface-variant">{situation.moduleCount} modules</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={() => startEdit(situation)} className="rounded-full bg-surface-container px-3 py-1.5 text-sm font-medium text-on-surface transition hover:bg-surface-container-high">
                      {t('admin.content.edit')}
                    </button>
                    <button type="button" onClick={() => remove(situation.id)} className="rounded-full bg-error/10 px-3 py-1.5 text-sm font-medium text-error transition hover:bg-error/20">
                      {t('admin.content.delete')}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
