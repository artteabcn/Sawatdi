import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const [kind, query] of [['English', 'turn left'], ['romanisation without accents', 'liao saai'], ['Thai', 'เลี้ยวซ้าย']] as const) {
  test(`finds a phrase by ${kind}`, async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' });
    await page.getByRole('searchbox').fill(query);
    const row = page.locator('main li', { hasText: 'เลี้ยวซ้าย' }).first();
    await expect(row).toContainText('Turn left');
    await row.getByRole('link').click();
    await expect(page.locator('article h1')).toHaveText('In the Taxi');
  });
}

test('finds lessons, says when nothing matches, and clears', async ({ page }) => {
  await page.goto('/de', { waitUntil: 'networkidle' });
  const box = page.getByRole('searchbox');
  await box.fill('taxi');
  await expect(page.locator('a[href="/de/lessons/taxi"]').first()).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include('[role="search"]').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  await box.fill('zzzz');
  await expect(page.getByRole('status')).toContainText(/nichts gefunden/i);
  await box.fill('');
  await expect(page.getByRole('status')).toHaveCount(0);
});
