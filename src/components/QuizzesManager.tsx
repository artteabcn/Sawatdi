import { useEffect, useState } from 'react';
import { type Locale, localePath, useTranslations } from '../i18n/ui.js';
import StringListField from './admin/StringListField.js';

interface Props {
  locale: Locale;
}

type QuizQuestionKind = 'multiple-choice' | 'true-false' | 'type-answer';

interface QuizQuestion {
  id: string;
  kind: QuizQuestionKind;
  prompt: string;
  promptThai?: string;
  options?: string[];
  answer: string;
  explanation?: string;
}

interface Quiz {
  id: string;
  slug: string;
  title: string;
  questions: QuizQuestion[];
  sortOrder: number;
}

type QuizForm = Omit<Quiz, 'id'>;

function newQuestionId(): string {
  return `q-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function emptyQuestion(): QuizQuestion {
  return { id: newQuestionId(), kind: 'multiple-choice', prompt: '', options: [], answer: '' };
}

const emptyForm: QuizForm = { slug: '', title: '', questions: [emptyQuestion()], sortOrder: 0 };

type ViewState = { status: 'loading' } | { status: 'signedOut' } | { status: 'forbidden' } | { status: 'ready' };

export default function QuizzesManager({ locale }: Props) {
  const t = useTranslations(locale);
  const [state, setState] = useState<ViewState>({ status: 'loading' });
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<QuizForm | null>(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      const sessionResponse = await fetch('/api/auth');
      const session = (await sessionResponse.json()) as { user: { role: string } | null };
      if (!session.user) {
        setState({ status: 'signedOut' });
        return;
      }
      const response = await fetch('/api/quizzes');
      if (response.status === 403) {
        setState({ status: 'forbidden' });
        return;
      }
      const payload = (await response.json()) as { quizzes: Quiz[] };
      setQuizzes(payload.quizzes);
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
    setForm({ ...emptyForm, questions: [emptyQuestion()], sortOrder: quizzes.length });
    setError('');
  }

  function startEdit(quiz: Quiz) {
    setEditingId(quiz.id);
    const { id, ...rest } = quiz;
    setForm(rest);
    setError('');
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(null);
    setError('');
  }

  function updateQuestion(index: number, changes: Partial<QuizQuestion>) {
    if (!form) return;
    setForm({ ...form, questions: form.questions.map((q, i) => (i === index ? { ...q, ...changes } : q)) });
  }

  function removeQuestion(index: number) {
    if (!form) return;
    setForm({ ...form, questions: form.questions.filter((_, i) => i !== index) });
  }

  function addQuestion() {
    if (!form) return;
    setForm({ ...form, questions: [...form.questions, emptyQuestion()] });
  }

  async function submit() {
    if (!form) return;
    setError('');
    try {
      const isNew = editingId === 'new';
      const response = await fetch('/api/quizzes', {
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
      await fetch('/api/quizzes', {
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
            {t('admin.quizzes.add')}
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
              <span className="mb-1 block">{t('admin.quizzes.slug')}</span>
              <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
            <label className="block text-sm text-on-surface-variant">
              <span className="mb-1 block">{t('admin.quizzes.fieldTitle')}</span>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
            </label>
          </div>

          <div className="space-y-4">
            <span className="block text-sm font-medium text-on-surface">{t('admin.quizzes.questions')}</span>
            {form.questions.map((question, index) => (
              <div key={question.id} className="space-y-3 rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">{t('admin.quizzes.question')} {index + 1}</span>
                  <button type="button" onClick={() => removeQuestion(index)} className="text-sm text-error hover:underline">
                    {t('admin.content.delete')}
                  </button>
                </div>

                <label className="block text-sm text-on-surface-variant">
                  <span className="mb-1 block">{t('admin.quizzes.kind')}</span>
                  <select
                    value={question.kind}
                    onChange={(e) => {
                      const kind = e.target.value as QuizQuestionKind;
                      updateQuestion(index, { kind, options: kind === 'multiple-choice' ? question.options ?? [] : undefined });
                    }}
                    className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary"
                  >
                    <option value="multiple-choice">{t('admin.quizzes.kind.multipleChoice')}</option>
                    <option value="true-false">{t('admin.quizzes.kind.trueFalse')}</option>
                    <option value="type-answer">{t('admin.quizzes.kind.typeAnswer')}</option>
                  </select>
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-sm text-on-surface-variant">
                    <span className="mb-1 block">{t('admin.quizzes.prompt')}</span>
                    <input value={question.prompt} onChange={(e) => updateQuestion(index, { prompt: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
                  </label>
                  <label className="block text-sm text-on-surface-variant">
                    <span className="mb-1 block">{t('admin.quizzes.promptThai')}</span>
                    <input value={question.promptThai ?? ''} onChange={(e) => updateQuestion(index, { promptThai: e.target.value })} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
                  </label>
                </div>

                {question.kind === 'multiple-choice' && (
                  <StringListField
                    label={t('admin.quizzes.options')}
                    values={question.options ?? []}
                    onChange={(options) => updateQuestion(index, { options })}
                    addLabel={t('admin.content.addItem')}
                  />
                )}

                <label className="block text-sm text-on-surface-variant">
                  <span className="mb-1 block">{t('admin.quizzes.answer')}</span>
                  {question.kind === 'true-false' ? (
                    <select value={question.answer} onChange={(e) => updateQuestion(index, { answer: e.target.value })} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary">
                      <option value="">—</option>
                      <option value="true">true</option>
                      <option value="false">false</option>
                    </select>
                  ) : (
                    <input value={question.answer} onChange={(e) => updateQuestion(index, { answer: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
                  )}
                </label>

                <label className="block text-sm text-on-surface-variant">
                  <span className="mb-1 block">{t('admin.quizzes.explanation')}</span>
                  <input value={question.explanation ?? ''} onChange={(e) => updateQuestion(index, { explanation: e.target.value })} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
                </label>
              </div>
            ))}
            <button type="button" onClick={addQuestion} className="text-sm font-medium text-primary hover:underline">
              {t('admin.quizzes.addQuestion')}
            </button>
          </div>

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
          {quizzes.length === 0 ? (
            <p className="p-5 text-sm text-on-surface-variant">{t('admin.quizzes.empty')}</p>
          ) : (
            <ul className="divide-y divide-outline-variant/20">
              {quizzes.map((quiz) => (
                <li key={quiz.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div>
                    <p className="text-sm font-medium text-on-surface">{quiz.title}</p>
                    <p className="text-sm text-on-surface-variant">{quiz.slug} · {quiz.questions.length} questions</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={() => startEdit(quiz)} className="rounded-full bg-surface-container px-3 py-1.5 text-sm font-medium text-on-surface transition hover:bg-surface-container-high">
                      {t('admin.content.edit')}
                    </button>
                    <button type="button" onClick={() => remove(quiz.id)} className="rounded-full bg-error/10 px-3 py-1.5 text-sm font-medium text-error transition hover:bg-error/20">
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
