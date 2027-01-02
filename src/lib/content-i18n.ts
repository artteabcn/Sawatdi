// Server-side only: the translation tables are too big to send to the browser.
// Content is stored in English; anything without a translation stays English.
import de from '../i18n/content/de.json';
import fr from '../i18n/content/fr.json';
import { useTranslations, type Locale } from '../i18n/ui.js';
import type { FlashcardDeck, Lesson, Quiz } from './content.js';
import { walkDeck, walkLesson, walkQuiz, phrase, type Templates, type Translate } from './content-walk.js';
import { slugLabel } from './format.js';

const tables: Partial<Record<Locale, Record<string, string>>> = { fr, de };

function translator(locale: Locale): Translate {
  const table = tables[locale];
  return (english) => table?.[english] ?? english;
}

function templates(locale: Locale): Templates {
  const t = useTranslations(locale);
  return { whatMeans: t('content.whatMeans'), howSay: t('content.howSay') };
}

export function localizeText(locale: Locale, value: string): string {
  return tables[locale] ? phrase(translator(locale), value) : value;
}

export function localizeLesson(locale: Locale, lesson: Lesson): Lesson {
  return tables[locale] ? walkLesson(translator(locale), lesson) : lesson;
}

export function localizeDeck(locale: Locale, deck: FlashcardDeck): FlashcardDeck {
  return tables[locale] ? walkDeck(translator(locale), templates(locale), deck) : deck;
}

export function localizeQuiz(locale: Locale, quiz: Quiz): Quiz {
  return tables[locale] ? walkQuiz(translator(locale), templates(locale), quiz) : quiz;
}

/** A deck has no title of its own, so it takes its lesson's. */
export function deckTitle(locale: Locale, slug: string, lessons: Lesson[]): string {
  const lesson = tables[locale] ? lessons.find((l) => l.slug === slug) : undefined;
  return lesson ? localizeText(locale, lesson.title) : slugLabel(slug);
}
