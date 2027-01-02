import type { APIRoute } from 'astro';
import { defaultLocale, isLocale } from '../../i18n/ui.js';
import { getDbFromContext } from '../../lib/auth.js';
import { listFlashcardDecks, listLessons, listQuizzes } from '../../lib/content.js';

export const prerender = false;

const PAGES = ['', '/lessons', '/flashcards', '/quizzes', '/situations', '/practice', '/profile', '/about', '/privacy', '/terms'];

/** Everything a device should keep so the app works without a connection. */
export const GET: APIRoute = async (context): Promise<Response> => {
  const db = await getDbFromContext(context);
  if (!db) return new Response(null, { status: 503 });
  const asked = context.url.searchParams.get('locale') ?? undefined;
  const locale = isLocale(asked) ? asked : defaultLocale;
  const [lessons, decks, quizzes] = await Promise.all([listLessons(db), listFlashcardDecks(db), listQuizzes(db)]);
  const pages = [
    '/',
    ...PAGES.map((page) => `/${locale}${page}`),
    ...lessons.map((l) => `/${locale}/lessons/${l.slug}`),
    ...decks.map((d) => `/${locale}/flashcards/${d.slug}`),
    ...quizzes.map((q) => `/${locale}/quizzes/${q.slug}`)
  ];
  const data = ['/dictionary.json', `/api/search?locale=${locale}`, '/favicon.svg', '/share-qr.svg'];
  return new Response(JSON.stringify({ pages, data }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-cache' } });
};
