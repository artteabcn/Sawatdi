import SpeakButton from './SpeakButton.js';
import { useEffect, useState } from 'react';
import { progress, rateCard } from '../stores/progress.js';
import { isDue } from '../services/srs.js';
import type { ReviewRating } from '../types/index.js';
import { useTranslations, type Locale } from '../i18n/ui.js';

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  phonetic?: string;
  examples?: string[];
}

interface FlashcardDeckProps {
  locale: Locale;
  deck: string;
  slug: string;
  cards: FlashcardItem[];
}

export default function FlashcardDeck({ locale, deck, slug, cards: allCards }: FlashcardDeckProps) {
  const t = useTranslations(locale);
  const [cards, setCards] = useState(allCards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);

  // "?review" (from the Practice page) keeps only the cards that are due.
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has('review')) return;
    const states = progress.get().cards;
    const due = allCards.filter((card) => {
      const state = states[`${slug}/${card.id}`];
      return state !== undefined && isDue(state);
    });
    if (due.length) setCards(due);
  }, [allCards, slug]);

  const current = cards[index];
  const total = cards.length;
  const canPrev = index > 0;
  const canNext = index < total - 1;

  const nextCard = () => {
    setFlipped(false);
    setIndex((value) => Math.min(value + 1, total - 1));
  };

  const prevCard = () => {
    setFlipped(false);
    setIndex((value) => Math.max(value - 1, 0));
  };

  const rate = (rating: ReviewRating) => {
    rateCard(`${slug}/${current.id}`, rating);
    if (canNext) nextCard();
    else setDone(true);
  };

  const ratingButtons: { rating: ReviewRating; color: string }[] = [
    { rating: 'again', color: 'bg-error/10 text-error' },
    { rating: 'hard', color: 'bg-secondary/10 text-secondary' },
    { rating: 'good', color: 'bg-primary/10 text-on-primary-container' },
    { rating: 'easy', color: 'bg-tertiary/10 text-tertiary' }
  ];

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const button = ratingButtons[Number(event.key) - 1];
      if (flipped && !done && button) rate(button.rating);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-on-surface-variant">
          <span>{deck}</span>
          <span>{t('flashcards.cardOf', { current: index + 1, total })}</span>
        </div>
        <div className="rounded-[32px] border border-outline-variant/30 bg-surface-container-low p-8 shadow-sm transition-transform duration-300">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-on-surface-variant">{t('flashcards.practice')}</p>
              <div className="flex items-center gap-2">
                <h2 className="text-3xl font-bold text-on-surface">{current.front}</h2>
                <SpeakButton locale={locale} text={current.front} />
              </div>
              {current.phonetic && <p className="mt-2 text-lg text-on-surface-variant">{current.phonetic}</p>}
            </div>
            <button
              type="button"
              onClick={() => setFlipped((value) => !value)}
              className="rounded-full border border-outline-variant/30 bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary-container hover:bg-primary hover:text-on-primary"
            >
              {t('flashcards.reveal')}
            </button>
          </div>

          {flipped ? (
            <div className="space-y-4">
              <div className="rounded-3xl bg-background p-6 shadow-sm border border-outline-variant/20">
                <p className="text-lg font-semibold text-primary">{current.back}</p>
              </div>
              {current.examples?.length ? (
                <div className="space-y-2 rounded-3xl bg-surface p-4 border border-outline-variant/20">
                  <p className="text-sm uppercase tracking-[0.2em] text-on-surface-variant">{t('flashcards.examples')}</p>
                  <ul className="space-y-2">
                    {current.examples.map((example) => (
                      <li key={example} className="text-sm leading-6 text-on-surface">{example}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : (
            <p className="text-sm leading-7 text-on-surface-variant">{t('flashcards.help')}</p>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={prevCard} disabled={!canPrev} className="btn-secondary w-full">
            ← {t('flashcards.previous')}
          </button>
          <button type="button" onClick={nextCard} disabled={!canNext} className="btn-primary w-full">
            {t('flashcards.next')} →
          </button>
        </div>
        {done ? (
          <p role="status" className="rounded-3xl bg-primary-container p-4 text-center text-sm font-semibold text-on-primary-container">{t('flashcards.done')}</p>
        ) : flipped ? (
          <div className="grid grid-cols-2 gap-3">
            {ratingButtons.map((button) => (
              <button key={button.rating} type="button" onClick={() => rate(button.rating)} className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition-transform active:scale-95 ${button.color} border-transparent`}>
                {t(`flashcards.${button.rating}`)}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
