// "Today's expression": a different everyday phrase each day, the same for everyone.
import type { FlashcardCard, FlashcardDeck } from './content.js';

// Only polite, everyday decks: no slang, swearing or word lists.
const DECKS = ['greetings', 'restaurant', 'hotel', 'taxi', 'shopping', 'hospital', 'airport', 'bank', 'renting', 'utilities', 'delivery', 'dating', 'phrases-with-you', 'time'];
const BANGKOK_OFFSET_MS = 7 * 60 * 60_000;
// A prime step jumps between decks from one day to the next and still visits every phrase.
const STEP = 37;

export interface DailyPhrase {
  slug: string;
  card: FlashcardCard;
}

export function phraseOfTheDay(decks: FlashcardDeck[], now: Date): DailyPhrase | null {
  const pool = decks.filter((deck) => DECKS.includes(deck.slug)).flatMap((deck) => deck.cards.map((card) => ({ slug: deck.slug, card })));
  if (pool.length === 0) return null;
  const day = Math.floor((now.getTime() + BANGKOK_OFFSET_MS) / 86_400_000);
  return pool[(day * STEP) % pool.length]!;
}
