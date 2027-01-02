import { useStore } from '@nanostores/react';
import { useEffect, useState } from 'react';
import type { SearchIndex } from '../lib/search.js';
import { progress } from '../stores/progress.js';
import { isDue } from '../services/srs.js';
import { slugLabel } from '../lib/format.js';
import { localePath, useTranslations, type Locale } from '../i18n/ui.js';

interface DueCardsProps {
  locale: Locale;
}

export default function DueCards({ locale }: DueCardsProps) {
  const t = useTranslations(locale);
  const { cards } = useStore(progress);

  // Deck names are their lessons' titles, in the reader's language.
  const [titles, setTitles] = useState<Record<string, string>>({});
  useEffect(() => {
    if (locale === 'en') return;
    fetch(`/api/search?locale=${locale}`)
      .then((response) => (response.ok ? (response.json() as Promise<SearchIndex>) : null))
      .then((index) => index && setTitles(Object.fromEntries(index.lessons.map((l) => [l.slug, l.title]))))
      .catch(() => undefined);
  }, [locale]);

  const due = new Map<string, number>();
  for (const [key, state] of Object.entries(cards)) {
    const deck = key.split('/')[0];
    if (deck && isDue(state)) due.set(deck, (due.get(deck) ?? 0) + 1);
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold">{t('practice.due.title')}</h3>
      {due.size === 0 ? (
        <p className="mt-2 text-sm text-on-surface-variant">{t('practice.due.none')}</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {[...due].map(([deck, n]) => (
            <li key={deck}>
              <a className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl bg-primary/10 px-4" href={`${localePath(locale, `/flashcards/${deck}`)}?review`}>
                <span className="font-semibold">{titles[deck] ?? slugLabel(deck)}</span>
                <span className="text-sm">{t('practice.due.count', { n })}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
