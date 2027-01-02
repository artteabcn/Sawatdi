import { expect, test } from '@playwright/test';
import { phraseOfTheDay } from '../src/lib/daily';
import type { FlashcardDeck } from '../src/lib/content';

const deck = (slug: string, size: number): FlashcardDeck => ({ id: slug, slug, sortOrder: 0, cards: Array.from({ length: size }, (_, i) => ({ id: `${slug}-${i}`, front: `${slug}${i}`, back: 'x' })) });

test("today's expression changes each Bangkok day and stays polite", () => {
  const decks = [deck('greetings', 6), deck('restaurant', 12), deck('swear-words', 14)];
  const on = (iso: string) => phraseOfTheDay(decks, new Date(iso))!.card.front;
  // 18:00 UTC is already the next day in Bangkok.
  expect(on('2027-01-02T16:00:00Z')).not.toBe(on('2027-01-02T18:00:00Z'));
  expect(on('2027-01-02T18:00:00Z')).toBe(on('2027-01-03T10:00:00Z'));
  const year = Array.from({ length: 365 }, (_, d) => phraseOfTheDay(decks, new Date(Date.UTC(2027, 0, 1 + d)))!);
  expect(new Set(year.map((p) => p.card.front)).size).toBe(18);
  expect(year.some((p) => p.slug === 'swear-words')).toBe(false);
});

test('the home page shows it with its meaning in the reader’s language', async ({ page }) => {
  await page.goto('/fr', { waitUntil: 'networkidle' });
  const card = page.locator('main section').last();
  await expect(card.locator('h4')).toHaveText(/[\u0E00-\u0E7F]/);
  await expect(card.getByRole('link')).toHaveAttribute('href', /\/fr\/lessons\/[a-z-]+$/);
});
