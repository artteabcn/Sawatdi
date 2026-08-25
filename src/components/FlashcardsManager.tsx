import { useEffect, useState } from 'react';
import { type Locale, localePath, useTranslations } from '../i18n/ui.js';
import StringListField from './admin/StringListField.js';

interface Props {
  locale: Locale;
}

interface FlashcardCard {
  id: string;
  front: string;
  back: string;
  phonetic?: string;
  examples?: string[];
}

interface Deck {
  id: string;
  slug: string;
  cards: FlashcardCard[];
  sortOrder: number;
}

type DeckForm = Omit<Deck, 'id'>;

function newCardId(): string {
  return `card-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const emptyForm: DeckForm = { slug: '', cards: [{ id: newCardId(), front: '', back: '' }], sortOrder: 0 };

type ViewState = { status: 'loading' } | { status: 'signedOut' } | { status: 'forbidden' } | { status: 'ready' };

export default function FlashcardsManager({ locale }: Props) {
  const t = useTranslations(locale);
  const [state, setState] = useState<ViewState>({ status: 'loading' });
  const [decks, setDecks] = useState<Deck[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<DeckForm | null>(null);
  const [error, setError] = useState('');

  async function load() {
    try {
      const sessionResponse = await fetch('/api/auth');
      const session = (await sessionResponse.json()) as { user: { role: string } | null };
      if (!session.user) {
        setState({ status: 'signedOut' });
        return;
      }
      const response = await fetch('/api/flashcards');
      if (response.status === 403) {
        setState({ status: 'forbidden' });
        return;
      }
      const payload = (await response.json()) as { decks: Deck[] };
      setDecks(payload.decks);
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
    setForm({ ...emptyForm, cards: [{ id: newCardId(), front: '', back: '' }], sortOrder: decks.length });
    setError('');
  }

  function startEdit(deck: Deck) {
    setEditingId(deck.id);
    const { id, ...rest } = deck;
    setForm(rest);
    setError('');
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(null);
    setError('');
  }

  function updateCard(index: number, changes: Partial<FlashcardCard>) {
    if (!form) return;
    setForm({ ...form, cards: form.cards.map((c, i) => (i === index ? { ...c, ...changes } : c)) });
  }

  function removeCard(index: number) {
    if (!form) return;
    setForm({ ...form, cards: form.cards.filter((_, i) => i !== index) });
  }

  function addCard() {
    if (!form) return;
    setForm({ ...form, cards: [...form.cards, { id: newCardId(), front: '', back: '' }] });
  }

  async function submit() {
    if (!form) return;
    setError('');
    try {
      const isNew = editingId === 'new';
      const response = await fetch('/api/flashcards', {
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
      await fetch('/api/flashcards', {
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
            {t('admin.flashcards.add')}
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
          <label className="block text-sm text-on-surface-variant">
            <span className="mb-1 block">{t('admin.flashcards.slug')}</span>
            <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
          </label>

          <div className="space-y-4">
            <span className="block text-sm font-medium text-on-surface">{t('admin.flashcards.cards')}</span>
            {form.cards.map((card, index) => (
              <div key={card.id} className="space-y-3 rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">{t('admin.flashcards.card')} {index + 1}</span>
                  <button type="button" onClick={() => removeCard(index)} className="text-sm text-error hover:underline">
                    {t('admin.content.delete')}
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-sm text-on-surface-variant">
                    <span className="mb-1 block">{t('admin.flashcards.front')}</span>
                    <input value={card.front} onChange={(e) => updateCard(index, { front: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
                  </label>
                  <label className="block text-sm text-on-surface-variant">
                    <span className="mb-1 block">{t('admin.flashcards.back')}</span>
                    <input value={card.back} onChange={(e) => updateCard(index, { back: e.target.value })} required className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
                  </label>
                  <label className="block text-sm text-on-surface-variant sm:col-span-2">
                    <span className="mb-1 block">{t('admin.flashcards.phonetic')}</span>
                    <input value={card.phonetic ?? ''} onChange={(e) => updateCard(index, { phonetic: e.target.value })} className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary" />
                  </label>
                </div>
                <StringListField
                  label={t('admin.flashcards.examples')}
                  values={card.examples ?? []}
                  onChange={(examples) => updateCard(index, { examples })}
                  addLabel={t('admin.content.addItem')}
                />
              </div>
            ))}
            <button type="button" onClick={addCard} className="text-sm font-medium text-primary hover:underline">
              {t('admin.flashcards.addCard')}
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
          {decks.length === 0 ? (
            <p className="p-5 text-sm text-on-surface-variant">{t('admin.flashcards.empty')}</p>
          ) : (
            <ul className="divide-y divide-outline-variant/20">
              {decks.map((deck) => (
                <li key={deck.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div>
                    <p className="text-sm font-medium text-on-surface">{deck.slug}</p>
                    <p className="text-sm text-on-surface-variant">{deck.cards.length} cards</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={() => startEdit(deck)} className="rounded-full bg-surface-container px-3 py-1.5 text-sm font-medium text-on-surface transition hover:bg-surface-container-high">
                      {t('admin.content.edit')}
                    </button>
                    <button type="button" onClick={() => remove(deck.id)} className="rounded-full bg-error/10 px-3 py-1.5 text-sm font-medium text-error transition hover:bg-error/20">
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
