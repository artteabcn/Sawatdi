import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the app meets the install requirements', async ({ page, request }) => {
  await page.goto('/en', { waitUntil: 'networkidle' });
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  for (const icon of manifest.icons as { src: string }[]) {
    expect((await request.get(icon.src)).headers()['content-type'], icon.src).toBe('image/png');
  }
  await page.waitForFunction(() => navigator.serviceWorker.getRegistration().then((r) => !!r?.active));
});

test('offers to install, and stays quiet after "Not now"', async ({ page }) => {
  await page.goto('/en/lessons', { waitUntil: 'networkidle' });
  // Stand in for the browser's offer, which automated browsers do not make.
  const offer = () =>
    page.evaluate(() => {
      const event = Object.assign(new Event('beforeinstallprompt'), {
        prompt: async () => void Object.assign(window, { asked: true }),
        userChoice: Promise.resolve({ outcome: 'accepted' })
      });
      window.dispatchEvent(event);
    });
  const prompt = page.getByRole('complementary', { name: 'Install Sawasdee' });

  await offer();
  await expect(prompt).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include('.install-prompt').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await prompt.getByRole('button', { name: 'Not now' }).click();
  await expect(prompt).toBeHidden();

  await page.reload({ waitUntil: 'networkidle' });
  await offer();
  await expect(prompt).toBeHidden();

  // The menu still offers it on request.
  await page.locator('header button[popovertarget="side-menu"]').click();
  await page.locator('#side-menu [data-install]').click();
  await prompt.getByRole('button', { name: 'Install app' }).click();
  await expect(prompt).toBeHidden();
  expect(await page.evaluate(() => (window as unknown as { asked: boolean }).asked)).toBe(true);
});

test.describe('on an iPhone', () => {
  test.use({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1' });
  test('explains how to add it from Safari', async ({ page }) => {
    await page.goto('/fr', { waitUntil: 'networkidle' });
    await expect(page.locator('.install-prompt')).toContainText('Safari');
  });
});
