// Writes public/share.png, the picture shown when the link is shared: `node scripts/build-share-image.mjs`.
// The QR code comes from public/share-qr.svg:
//   python -c "import segno; segno.make('https://sawatdi.pages.dev/', error='m').save('public/share-qr.svg', border=4, scale=8, light='#ffffff')"
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const file = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
const data = (name) => `data:image/svg+xml;base64,${readFileSync(file(name)).toString('base64')}`;

const html = `<body style="margin:0;width:1200px;height:630px;box-sizing:border-box;padding:80px;display:flex;align-items:center;gap:64px;background:#0d6b33;color:#fdf6e3;font-family:'Segoe UI',system-ui,sans-serif">
  <div style="flex:1">
    <img src="${data('icon-512.svg')}" width="150" height="150" style="border-radius:32px;box-shadow:0 0 0 3px #f0c274">
    <h1 style="margin:36px 0 12px;font-size:62px;line-height:1.1">Sawasdee Companion</h1>
    <p style="margin:0;font-size:36px;line-height:1.35">Learn to speak and read Thai.<br>Free, in English, French and German.</p>
    <p style="margin:32px 0 0;font-size:28px;color:#f0c274">sawatdi.pages.dev</p>
  </div>
  <img src="${data('share-qr.svg')}" width="340" height="340" style="border-radius:24px;background:#fff">
</body>`;

const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: file('share.png') });
await browser.close();
