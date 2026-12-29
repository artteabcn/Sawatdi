import type { APIRoute } from 'astro';
import { getDbFromContext } from '../../lib/auth.js';
import { listFlashcardDecks, listLessons } from '../../lib/content.js';
import type { SearchIndex } from '../../lib/search.js';

export const prerender = false;

export const GET: APIRoute = async (context) => {
  const db = await getDbFromContext(context);
  if (!db) return new Response(null, { status: 503 });
  const [lessons, decks] = await Promise.all([listLessons(db), listFlashcardDecks(db)]);
  const index: SearchIndex = {
    lessons: lessons.map(({ slug, title, description }) => ({ slug, title, description })),
    phrases: decks.flatMap((deck) =>
      deck.cards.map((card) => ({ slug: deck.slug, thai: card.front, phonetic: card.phonetic ?? '', meaning: card.back }))
    )
  };
  return new Response(JSON.stringify(index), {
    headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=300' }
  });
};
