import { createServer, request as forward, type Server } from 'node:http';
import { expect, test } from '@playwright/test';

// A doorway to the app that the test can shut, like losing the signal.
const PORT = 8802;
let door: Server;

const open = (): Promise<void> => {
  door = createServer((incoming, outgoing) => {
    const upstream = forward({ host: '127.0.0.1', port: 8799, path: incoming.url, method: incoming.method, headers: incoming.headers }, (response) => {
      outgoing.writeHead(response.statusCode ?? 502, response.headers);
      response.pipe(outgoing);
    });
    incoming.pipe(upstream);
  });
  return new Promise((resolve) => door.listen(PORT, '127.0.0.1', resolve));
};

test('the whole app opens without a connection', async ({ page, context }, info) => {
  test.skip(info.project.name !== 'desktop', 'one doorway is enough');
  await open();
  const url = (path: string) => `http://127.0.0.1:${PORT}${path}`;
  await page.goto(url('/fr/about'));
  await expect(page.locator('[data-offline="ready"]')).toBeVisible({ timeout: 60_000 });
  await page.getByRole('button', { name: 'Télécharger pour le hors ligne' }).click();
  await expect(page.locator('[data-offline="ready"]')).toBeVisible({ timeout: 60_000 });

  door.closeAllConnections();
  await new Promise((resolve) => door.close(resolve));
  await context.setOffline(true);

  // None of these was visited while connected.
  for (const path of ['/fr/lessons', '/fr/lessons/hotel', '/fr/flashcards/taxi', '/fr/quizzes/i-and-you', '/fr/situations', '/fr/practice', '/fr/profile', '/fr']) {
    await page.goto(url(path));
    await expect(page.locator('main, article').first()).toBeVisible();
  }
  await page.goto(url('/fr/flashcards/taxi'));
  await page.getByRole('button', { name: /reveal|révéler|afficher|voir/i }).first().click();
  await page.goto(url('/fr'));
  await page.getByRole('searchbox').fill('elephant');
  await expect(page.getByText('ช้าง').first()).toBeVisible();
});

test('the offline file list holds only files a browser can fetch', async ({ request }) => {
  const sw = await (await request.get('/sw.js')).text();
  expect(sw).not.toContain('_worker.js');
});
