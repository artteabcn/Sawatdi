import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { type Locale, useTranslations } from '../i18n/ui.js';

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

interface Props {
  locale: Locale;
}

const STORAGE_PREFIX = 'sawatdi:todos:';
const FILTERS = ['all', 'active', 'completed'] as const;

type Filter = (typeof FILTERS)[number];

function createId() {
  return `todo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function TodoList({ locale }: Props) {
  const t = useTranslations(locale);
  const [items, setItems] = useState<TodoItem[]>([]);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    try {
      const storageKey = `${STORAGE_PREFIX}${locale}`;
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as TodoItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
          return;
        }
      }
      setItems([]);
    } catch {
      setItems([]);
    }
  }, [locale]);

  useEffect(() => {
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${locale}`, JSON.stringify(items));
    } catch {
      // Ignore storage write failures in private browsing / blocked storage.
    }
  }, [items, locale]);

  const visibleItems = useMemo(() => {
    switch (filter) {
      case 'active':
        return items.filter((item) => !item.completed);
      case 'completed':
        return items.filter((item) => item.completed);
      default:
        return items;
    }
  }, [filter, items]);

  const remainingCount = items.filter((item) => !item.completed).length;
  const completedCount = items.length - remainingCount;

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setItems((current) => [
      {
        id: createId(),
        text,
        completed: false,
        createdAt: new Date().toISOString()
      },
      ...current
    ]);
    setDraft('');
  }

  function toggleTodo(id: string) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  }

  function removeTodo(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function clearCompleted() {
    setItems((current) => current.filter((item) => !item.completed));
  }

  return (
    <section className="mb-8 rounded-[28px] border border-outline-variant/30 bg-surface-container-low p-5 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-on-surface-variant">{t('profile.todo.title')}</p>
          <h3 className="mt-2 text-xl font-semibold text-on-surface">{t('profile.todo.subtitle')}</h3>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          <span className="material-symbols-outlined text-base">check_circle</span>
          <span>{remainingCount} {t('profile.todo.remaining')}</span>
        </div>
      </div>

      <form className="mb-4 flex flex-col gap-2 sm:flex-row" onSubmit={addTodo}>
        <label className="sr-only" htmlFor="todo-input">{t('profile.todo.placeholder')}</label>
        <input
          id="todo-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="flex-1 rounded-2xl border border-outline-variant/40 bg-surface px-4 py-3 text-sm text-on-surface outline-none ring-0 focus:border-primary"
          placeholder={t('profile.todo.placeholder')}
          maxLength={140}
        />
        <button type="submit" className="rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-on-primary transition hover:opacity-90">
          {t('profile.todo.add')}
        </button>
      </form>

      <div className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((value) => {
          const isActive = filter === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${isActive ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant/40 text-on-surface-variant'}`}
            >
              {t(`profile.todo.filter.${value}`)}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-outline-variant/40 bg-surface-container-lowest p-4 text-sm text-on-surface-variant">
          {t('profile.todo.empty')}
        </div>
      ) : (
        <ul className="space-y-2">
          {visibleItems.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-3">
              <label className="flex flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTodo(item.id)}
                  className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
                />
                <span className={`text-sm leading-6 ${item.completed ? 'text-on-surface-variant line-through' : 'text-on-surface'}`}>
                  {item.text}
                </span>
              </label>
              <button
                type="button"
                onClick={() => removeTodo(item.id)}
                className="rounded-full p-2 text-on-surface-variant transition hover:bg-surface-container hover:text-primary"
                aria-label={t('profile.todo.delete')}
              >
                <span className="material-symbols-outlined text-base">delete</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {completedCount > 0 && (
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-surface-container-lowest p-3 text-sm text-on-surface-variant">
          <span>{t('profile.todo.completed', { n: completedCount })}</span>
          <button type="button" onClick={clearCompleted} className="font-medium text-primary">
            {t('profile.todo.clear')}
          </button>
        </div>
      )}
    </section>
  );
}
