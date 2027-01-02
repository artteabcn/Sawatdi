// Saves every page for the language in use, so a traveller without signal still
// has the whole app. Runs quietly once the service worker is in charge.
export type OfflineState = 'saving' | 'ready' | 'unavailable';

const KEY = 'sawatdi:offline';
const REFRESH_MS = 24 * 60 * 60_000;
const PARALLEL = 4;

let state: OfflineState = 'unavailable';

export const offlineState = (): OfflineState => state;

function report(next: OfflineState): void {
  state = next;
  window.dispatchEvent(new Event('sawatdi:offline'));
}

// A page reached through a redirect may not be used to answer a navigation.
async function plain(response: Response): Promise<Response> {
  return response.redirected ? new Response(await response.blob(), { status: response.status, headers: response.headers }) : response;
}

async function keep(cache: Cache, url: string): Promise<void> {
  const response = await fetch(url, { credentials: 'same-origin' });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  await cache.put(url, await plain(response));
}

// Google's stylesheets and the font files they name.
async function keepFonts(): Promise<void> {
  const cache = await caches.open('fonts');
  for (const link of document.querySelectorAll<HTMLLinkElement>('link[href^="https://fonts.googleapis.com/css"]')) {
    const css = await fetch(link.href);
    if (!css.ok) continue;
    await cache.put(link.href, css.clone());
    const files = [...(await css.text()).matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]!);
    await Promise.all(files.map(async (file) => (await cache.match(file)) ?? cache.add(file)));
  }
}

async function saveAll(locale: string): Promise<void> {
  const list = (await (await fetch(`/api/offline?locale=${locale}`)).json()) as { pages: string[]; data: string[] };
  const pages = await caches.open('pages');
  const data = await caches.open('data');
  const jobs = [...list.pages.map((url) => () => keep(pages, url)), ...list.data.map((url) => () => keep(data, url))];
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    for (let job = jobs.pop(); job; job = jobs.pop()) await job();
  }));
  await keepFonts();
}

let running = false;

/** `asked` is the download button: save again now, even on a data-saving phone. */
export async function saveForOffline(locale: string, asked = false): Promise<void> {
  if (running || !('serviceWorker' in navigator) || !('caches' in window)) return;
  const [language, when] = (localStorage.getItem(KEY) ?? ':0').split(':');
  if (!asked && language === locale && Date.now() - Number(when) < REFRESH_MS && (await caches.has('pages'))) return report('ready');
  // Respect a phone set to save data.
  if (!navigator.onLine || (!asked && (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)) return;
  running = true;
  report('saving');
  try {
    await navigator.serviceWorker.ready;
    await saveAll(locale);
    localStorage.setItem(KEY, `${locale}:${Date.now()}`);
    report('ready');
  } catch {
    report('unavailable');
  } finally {
    running = false;
  }
}
