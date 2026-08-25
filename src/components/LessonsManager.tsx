import { useEffect, useState } from 'react';
import { type Locale, localePath, useTranslations } from '../i18n/ui.js';
import StringListField from './admin/StringListField.js';

interface Props {
  locale: Locale;
}

interface Lesson {
  id: string;
  slug: string;
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  unit: string;
  description: string;
  duration: number;
  objectives: string[];
  tags: string[];
  publishedAt: string;
  body: string;
  sortOrder: number;
}

type LessonForm = Omit<Lesson, 'id'>;

const emptyForm: LessonForm = {
  slug: '',
  title: '',
  level: 'beginner',
  unit: '',
  description: '',
  duration: 10,
  objectives: [],
  tags: [],
  publishedAt: new Date().toISOString().slice(0, 10),
  body: '',
  sortOrder: 0
};

type ViewState = { status: 'loading' } | { status: 'signedOut' } | { status: 'forbidden' } | { status: 'ready' };

export default function LessonsManager({ locale }: Props) {
  const t = useTranslations(locale);
  const [state, setState] = useState<ViewState>({ status: 'loading' });
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<LessonForm | null>(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      const sessionResponse = await fetch('/api/auth');
      const session = (await sessionResponse.json()) as { user: { role: string } | null };
      if (!session.user) {
        setState({ status: 'signedOut' });
        return;
      }
      const response = await fetch('/api/lessons');
      if (response.status === 403) {
        setState({ status: 'forbidden' });
        return;
      }
      const payload = (await response.json()) as { lessons: Lesson[] };
      setLessons(payload.lessons);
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
    setForm(emptyForm);
    setError('');
  }

  function startEdit(lesson: Lesson) {
    setEditingId(lesson.id);
    const { id, ...rest } = lesson;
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
      const response = await fetch('/api/lessons', {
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
      await fetch('/api/lessons', {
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
            {t('admin.lessons.add')}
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
              <span className="mb-1 block">{t('admin.lessons.slug')}</span>
              <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.lessons.fieldTitle')}</span>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.lessons.level')}</span>
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as Lesson['level'] })} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary">
                <option value="beginner">{t('admin.lessons.level.beginner')}</option>
                <option value="intermediate">{t('admin.lessons.level.intermediate')}</option>
                <option value="advanced">{t('admin.lessons.level.advanced')}</option>
              </select>
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.lessons.unit')}</span>
              <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.lessons.duration')}</span>
              <input type="number" min={1} value={form.duration} onChange={(e) => setForm({ ...form, duration: Number(e.target.value) })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.lessons.publishedAt')}</span>
              <input type="date" value={form.publishedAt} onChange={(e) => setForm({ ...form, publishedAt: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant sm:col-span-2">
              <span className="mb-1 block">{t('admin.lessons.description')}</span>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={2} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
          </div>

          <StringListField label={t('admin.lessons.objectives')} values={form.objectives} onChange={(objectives) => setForm({ ...form, objectives })} addLabel={t('admin.content.addItem')} />
          <StringListField label={t('admin.lessons.tags')} values={form.tags} onChange={(tags) => setForm({ ...form, tags })} addLabel={t('admin.content.addItem')} />

          <label className="block text-sm text-on-surface-variant">
            <span className="mb-1 block">{t('admin.lessons.body')}</span>
            <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} required rows={10} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 font-mono text-sm text-on-surface outline-none focus:border-primary" />
          </label>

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
          {lessons.length === 0 ? (
            <p className="p-5 text-sm text-on-surface-variant">{t('admin.lessons.empty')}</p>
          ) : (
            <ul className="divide-y divide-outline-variant/20">
              {lessons.map((lesson) => (
                <li key={lesson.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div>
                    <p className="text-sm font-medium text-on-surface">{lesson.title}</p>
                    <p className="text-sm text-on-surface-variant">{lesson.slug} · {lesson.unit} · {lesson.level}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={() => startEdit(lesson)} className="rounded-full bg-surface-container px-3 py-1.5 text-sm font-medium text-on-surface transition hover:bg-surface-container-high">
                      {t('admin.content.edit')}
                    </button>
                    <button type="button" onClick={() => remove(lesson.id)} className="rounded-full bg-error/10 px-3 py-1.5 text-sm font-medium text-error transition hover:bg-error/20">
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
