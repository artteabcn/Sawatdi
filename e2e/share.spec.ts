import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the app can be shared from the menu and the About page', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/fr', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('button', { name: 'Partager l’application' }).click();
  const dialog = page.getByRole('dialog', { name: 'Partager avec un ami' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('img', { name: 'QR code de l’application' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', /wa\.me.*sawatdi\.pages\.dev/);
  await dialog.getByRole('button', { name: 'Copier le lien' }).click();
  await expect(dialog.getByText('Lien copié')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('https://sawatdi.pages.dev/');
  const { violations } = await new AxeBuilder({ page }).include('dialog').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();

  await page.goto('/en/about', { waitUntil: 'networkidle' });
  await page.locator('main').getByRole('button', { name: 'Share the app' }).click();
  await expect(page.getByRole('dialog', { name: 'Share with a friend' })).toBeVisible();
});

test('a shared link has a preview picture', async ({ page, request }) => {
  for (const path of ['/', '/en']) {
    const html = await (await request.get(path)).text();
    expect(html).toContain('property="og:image" content="https://sawatdi.pages.dev/share.png"');
  }
  const image = await page.request.get('/share.png');
  expect(image.headers()['content-type']).toBe('image/png');
});
