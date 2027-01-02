import { expect, test } from '@playwright/test';

test('every situation tile opens its phrases', async ({ page }) => {
  await page.goto('/en/situations');
  const links = await page.locator('main a').evaluateAll((a) => a.map((x) => x.getAttribute('href') ?? ''));
  expect(links.length).toBe(13);
  await page.locator('main a', { hasText: 'Taxi' }).click();
  await expect(page.locator('article h1')).toHaveText('In the Taxi');
  await expect(page.getByRole('button', { name: 'Listen: เลี้ยวซ้าย' })).toBeVisible();
});

test('practice starts empty, then counts a finished quiz and rated cards', async ({ page }) => {
  await page.goto('/en/practice', { waitUntil: 'networkidle' });
  const stat = (label: string) => page.locator('dl > div', { hasText: label }).locator('dd');
  await expect(stat('Quizzes taken')).toHaveText('0');
  await expect(stat('Day streak')).toHaveText('0');
  await expect(page.getByText('Nothing due')).toBeVisible();

  await page.goto('/en/quizzes/beautiful', { waitUntil: 'networkidle' });
  for (let n = 0; n < 5; n++) {
    await page.locator('main .grid button').first().click();
    await page.getByRole('button', { name: /check/i }).click();
    await page.getByRole('button', { name: /next/i }).click();
  }
  await page.goto('/en/flashcards/beautiful', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /reveal/i }).click();
  await page.getByRole('button', { name: 'again' }).click();
  await expect(page.getByText('Card 2 of 5')).toBeVisible();
  await page.getByRole('button', { name: /reveal/i }).click();
  await page.keyboard.press('3'); // "good": due tomorrow, so not listed now

  await page.clock.install({ time: new Date(Date.now() + 2 * 60_000) });
  await page.goto('/en/practice', { waitUntil: 'networkidle' });
  await expect(stat('Quizzes taken')).toHaveText('1');
  await expect(stat('Day streak')).toHaveText('1');
  await page.getByRole('link', { name: /1 cards due/ }).click();
  await expect(page.getByText('Card 1 of 1')).toBeVisible();
});

test('practice and situations have no accessibility violations', async ({ page }) => {
  const { default: AxeBuilder } = await import('@axe-core/playwright');
  for (const path of ['/en/practice', '/en/situations']) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`), path).toEqual([]);
  }
});
