import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('reads Thai from a picture and explains known words', async ({ page }) => {
  test.setTimeout(120_000);
  const external: string[] = [];
  page.on('request', (r) => {
    const url = new URL(r.url());
    if (r.url().includes('tesseract') && url.hostname !== '127.0.0.1') external.push(r.url());
  });
  await page.goto('/en/ocr', { waitUntil: 'networkidle' });

  // Draw a sign to photograph.
  const png = await page.evaluate(async () => {
    await document.fonts.load('700 120px "Noto Sans Thai"', 'สวย');
    const c = document.createElement('canvas');
    c.width = 900;
    c.height = 300;
    const g = c.getContext('2d')!;
    g.fillStyle = '#fff';
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#000';
    g.font = '700 130px "Noto Sans Thai"';
    g.fillText('น่ารัก สวย', 60, 200);
    return c.toDataURL('image/png').split(',')[1]!;
  });
  await page.locator('input[type="file"]').last().setInputFiles({ name: 'sign.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') });

  const words = page.locator('li', { hasText: 'สวย' });
  await expect(words.first()).toContainText('sǔay', { timeout: 90_000 });
  await expect(page.getByText('Text found')).toBeVisible();
  expect(external).toEqual([]);

  const { violations } = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
});
