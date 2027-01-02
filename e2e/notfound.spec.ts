import { expect, test } from '@playwright/test';

for (const path of ['/en/auth', '/nope', '/fr/quiz/none/at/all']) {
  test(`a wrong address shows a not-found page once (${path})`, async ({ page }) => {
    let loads = 0;
    page.on('framenavigated', (frame) => {
      if (frame === page.mainFrame()) loads += 1;
    });
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await page.waitForTimeout(1500);
    expect(loads).toBe(1);
    await expect(page.locator('main a').first()).toBeVisible();
  });
}
