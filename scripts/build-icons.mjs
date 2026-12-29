// Writes every app icon into public/: `node scripts/build-icons.mjs`.
// The letter ส is drawn as stroked paths, so no icon depends on an installed font.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
const GREEN = '#0d6b33';
const GOLD = '#f0c274';
const CREAM = '#fdf6e3';

// ส on a 100x100 grid, placed so that its optical centre lands on (cx, cy).
const letter = (cx, cy, scale, width) =>
  `<g transform="translate(${cx} ${cy}) scale(${scale}) translate(-51 -46.5)" fill="none" stroke="${CREAM}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">` +
  '<circle cx="34.5" cy="73" r="6.8"/>' +
  '<path d="M27.7 73V60C27.7 49 37 44.5 49 44.5C62 44.5 72 50.5 73 60"/>' +
  '<path d="M73 79.5V42C73 28 63 20 50 20C40.5 20 33 23.5 27.5 29"/>' +
  '<path d="M78.5 13C75 22 68 28 57.5 32.5"/></g>';

const gold = (width, d) =>
  `<path fill="none" stroke="${GOLD}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;

// The temple gate: a Thai gable with upturned finials around the letter.
const full =
  gold(3.2, 'M19 86V47C33 41 44 29 50 14C56 29 67 41 81 47V86') +
  gold(3.2, 'M19 47C14 47 11 44 10 39M81 47C86 47 89 44 90 39M50 14C50 10 52 8 55 7') +
  gold(1.4, 'M24.5 86V50.5C36 44.5 45 34 50 23C55 34 64 44.5 75.5 50.5V86') +
  gold(3.2, 'M14 87H86') +
  letter(50, 62.5, 0.54, 8.5);

// Browser tab and header: only the roof and the letter, heavier, to survive 16-32px.
const small =
  gold(6.5, 'M9 44C29 37 42 23 50 8C58 23 71 37 91 44') +
  gold(5, 'M9 44C6.5 43 5 41 4.5 37M91 44C93.5 43 95 41 95.5 37') +
  letter(50, 65, 0.68, 9);

// `scale` shrinks the art about the centre; `radius` 0 gives a full-bleed square.
const svg = (art, { size, radius = 21, scale = 1 }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="Sawasdee">` +
  `<rect width="100" height="100" rx="${radius}" fill="${GREEN}"/>` +
  `<g transform="translate(50 50) scale(${scale}) translate(-50 -47)">${art}</g></svg>\n`;

// The small art is centred on (50, 50) rather than (50, 47).
const tab = `<g transform="translate(0 -3)">${small}</g>`;

writeFileSync(out('favicon.svg'), svg(tab, { size: 32 }));
writeFileSync(out('icon-192.svg'), svg(full, { size: 192 }));
writeFileSync(out('icon-512.svg'), svg(full, { size: 512 }));

const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage();
const png = async (name, options) => {
  await page.setViewportSize({ width: options.size, height: options.size });
  await page.setContent(`<body style="margin:0">${svg(full, options)}`);
  await page.screenshot({ path: out(name), omitBackground: true });
};
await png('icon-192.png', { size: 192 });
await png('icon-512.png', { size: 512 });
// Maskable: full bleed, with all the art inside the centre circle of 40% radius.
await png('icon-maskable-512.png', { size: 512, radius: 0, scale: 0.72 });
// iOS rounds the corners itself.
await png('apple-touch-icon.png', { size: 180, radius: 0, scale: 0.92 });
await browser.close();
