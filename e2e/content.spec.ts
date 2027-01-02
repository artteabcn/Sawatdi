import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('every lesson opens with its own deck and quiz, without sideways scrolling', async ({ page }) => {
  await page.goto('/en/lessons');
  const links = await page.locator('article a').evaluateAll((a) => a.map((x) => x.getAttribute('href') ?? ''));
  expect(links.length).toBe(34);

  for (const href of links) {
    const slug = href.split('/').pop() ?? '';
    await page.goto(href);
    await expect(page.locator('article h1')).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, slug).toBeLessThanOrEqual(0);
    if (slug === 'tones') continue; // no deck or quiz of its own
    await expect(page.locator(`a[href="/en/flashcards/${slug}"]`), slug).toBeVisible();
    await expect(page.locator(`a[href="/en/quizzes/${slug}"]`), slug).toBeVisible();
  }
});

for (const locale of ['en', 'fr', 'de']) {
  test(`lists load in ${locale}`, async ({ page }) => {
    for (const path of ['lessons', 'flashcards', 'quizzes']) {
      await page.goto(`/${locale}/${path}`);
      expect(await page.locator('article').count(), path).toBeGreaterThan(18);
    }
  });
}

test('flashcard reveals the meaning', async ({ page }) => {
  await page.goto('/en/flashcards/telling-time', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'เที่ยงคืน' })).toBeVisible();
  await page.getByRole('button', { name: /reveal/i }).click();
  await expect(page.getByText('00:00, midnight')).toBeVisible();
});

test('a correct quiz answer counts towards the score', async ({ page }) => {
  await page.goto('/en/quizzes/beautiful', { waitUntil: 'networkidle' });
  const meanings: Record<string, string> = { สวย: 'beautiful', สวยงาม: 'gorgeous', งดงาม: 'elegant', น่ารัก: 'cute', ดูดี: 'good-looking' };
  for (let n = 0; n < 5; n++) {
    const prompt = (await page.locator('main h2').innerText()).trim();
    const thai = Object.keys(meanings).find((w) => prompt === `What does ${w} mean?`);
    const answer = thai ? meanings[thai] : Object.keys(meanings).find((w) => prompt === `How do you say "${meanings[w]}"?`);
    // A Thai answer also carries its pronunciation.
    await page.locator('main .grid button').filter({ has: page.getByText(answer!, { exact: true }) }).click();
    await page.getByRole('button', { name: /check/i }).click();
    await page.getByRole('button', { name: /next/i }).click();
  }
  await expect(page.getByRole('heading', { level: 2 })).toContainText('5');
});

test('lesson and quiz pages have no accessibility violations', async ({ page }) => {
  for (const path of ['/en/lessons/telling-time', '/en/quizzes/beautiful']) {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`), path).toEqual([]);
  }
});

test('the first lessons show corrected Thai', async ({ page }) => {
  await page.goto('/en/lessons/tones');
  for (const word of ['คา', 'ข่า', 'ค่า', 'ค้า', 'ขา']) await expect(page.locator('td', { hasText: new RegExp(`^${word}\\s*(volume_up)?$`) })).toBeVisible();
  await page.goto('/en/lessons/greetings');
  await expect(page.locator('article')).toContainText('ยินดีที่ได้รู้จัก');
  await expect(page.locator('article')).not.toContainText('เชียวหลอย');
});
