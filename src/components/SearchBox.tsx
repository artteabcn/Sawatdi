import { useRef, useState } from 'react';
import SpeakButton from './SpeakButton.js';
import { search, type SearchIndex } from '../lib/search.js';
import { localePath, useTranslations, type Locale } from '../i18n/ui.js';

interface SearchBoxProps {
  locale: Locale;
}

const LESSON_LIMIT = 5;
const PHRASE_LIMIT = 20;

export default function SearchBox({ locale }: SearchBoxProps) {
  const t = useTranslations(locale);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<SearchIndex>();
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);

  async function load(): Promise<void> {
    if (index || loading.current) return;
    loading.current = true;
    setFailed(false);
    try {
      const response = await fetch('/api/search');
      if (!response.ok) throw new Error(String(response.status));
      setIndex((await response.json()) as SearchIndex);
    } catch {
      setFailed(true);
    } finally {
      loading.current = false;
    }
  }

  const found = index ? search(index, query) : undefined;
  const total = found ? found.lessons.length + found.phrases.length : 0;
  const lessonHref = (slug: string): string => localePath(locale, `/lessons/${slug}`);

  return (
    <div role="search" className="space-y-3">
      <div className="relative">
        <span className="material-symbols-outlined pointer-events-none absolute left-4 top-3 text-on-surface-variant" aria-hidden="true">search</span>
        <input
          type="search"
          name="q"
          autoComplete="off"
          enterKeyHint="search"
          value={query}
          onFocus={load}
          onChange={(event) => {
            setQuery(event.target.value);
            void load();
          }}
          onKeyDown={(event) => {
            // Results are already showing; Enter only puts the phone keyboard away.
            if (event.key === 'Enter') event.currentTarget.blur();
          }}
          placeholder={t('search.placeholder')}
          aria-label={t('search.aria')}
          className="h-12 w-full rounded-full border-none bg-surface-container pl-12 pr-4 text-base text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary"
        />
      </div>

      {query.trim() ? (
        <div className="space-y-3">
          <p role="status" className="px-1 text-sm">
            {failed ? t('search.failed') : !found ? t('search.loading') : total === 0 ? t('search.none') : t('search.count', { n: total })}
          </p>
          {found && found.lessons.length > 0 ? (
            <ul className="space-y-2">
              {found.lessons.slice(0, LESSON_LIMIT).map((lesson) => (
                <li key={lesson.slug}>
                  <a href={lessonHref(lesson.slug)} className="card flex min-h-[44px] items-center gap-3">
                    <span className="material-symbols-outlined text-primary" aria-hidden="true">menu_book</span>
                    <span>
                      <span className="block font-semibold">{lesson.title}</span>
                      <span className="block text-sm text-on-surface-variant">{lesson.description}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {found && found.phrases.length > 0 ? (
            <ul className="card divide-y divide-outline-variant/40">
              {found.phrases.slice(0, PHRASE_LIMIT).map((phrase, i) => (
                <li key={`${phrase.slug}-${phrase.thai}-${i}`} className="flex items-center gap-3 py-2">
                  <a href={lessonHref(phrase.slug)} className="min-w-0 flex-1">
                    <span lang="th" className="block font-thai text-lg font-bold">{phrase.thai}</span>
                    <span className="block text-xs text-on-surface-variant">{phrase.phonetic}</span>
                    <span className="block text-sm">{phrase.meaning}</span>
                  </a>
                  <SpeakButton locale={locale} text={phrase.thai} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
