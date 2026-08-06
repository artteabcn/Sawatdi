// Generate Cloudflare Pages deploy config + project files matching the owner's existing UX.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

const root = 'c:/Users/user/Downloads/Sawatdi';

// ---------- wrangler.toml (for `wrangler pages deploy dist`) ----------
writeFileSync(`${root}/wrangler.toml`, `name = "sawatdi"
compatibility_date = "2025-01-01"
pages_build_output_dir = "dist"

# Optional: enable smart placement for lower latency.
[placement]
mode = "smart"
`);

// ---------- .nvmrc ----------
writeFileSync(`${root}/.nvmrc`, `20\n`);

// ---------- _routes.json (CF Pages functions routing) ----------
// With output:'static' there are no pages functions, so include everything.
writeFileSync(`${root}/public/_routes.json`, JSON.stringify({
  version: 1,
  include: ["/*"],
  exclude: []
}, null, 2) + '\n');

// ---------- Build script documentation ----------
writeFileSync(`${root}/DEPLOY.md`, [
  '# Deploying Sawatdi to Cloudflare Pages',
  '',
  '## Option A — Git-connected (automatic, recommended)',
  '',
  '1. Push this repo to https://github.com/artteabcn/Sawatdi.',
  '2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.',
  '3. Pick the `Sawatdi` repo, branch `main`.',
  '4. Build settings:',
  '   - Framework preset: **Astro**',
  '   - Build command: `npm run build`',
  '   - Build output directory: `dist`',
  '   - Environment variables: `NODE_VERSION = 20`',
  '5. Save & Deploy. Every push to `main` rebuilds and deploys automatically.',
  '',
  '## Option B — Direct upload via Wrangler CLI',
  '',
  '```bash',
  'npm install',
  'npm run build            # outputs dist/',
  'npx wrangler pages deploy dist --project-name=sawatdi',
  '```',
  '',
  'On first run you will be asked to log in and create the project. The deploy URL',
  'is printed at the end (e.g. https://sawatdi.pages.dev).',
  '',
  '## Custom domain',
  '',
  'Cloudflare Dashboard → your Pages project → Custom domains → Set up a CNAME.',
  'Update `site` in `astro.config.mjs` and `Sitemap:` in `public/robots.txt` to your domain.',
  ''
].join('\n') + '\n');

// ---------- tailwind config: align classes with owner index.html -----------
writeFileSync(`${root}/tailwind.config.mjs`, `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Material 3 palette from the original Sawasdee Companion UI
        'surface-container-highest': '#e2e2e4',
        'on-tertiary-fixed': '#3d0606',
        'on-secondary-fixed': '#241a00',
        surface: '#f9f9fb',
        'on-primary': '#ffffff',
        'outline-variant': '#bec9c1',
        error: '#ba1a1a',
        'inverse-on-surface': '#f0f0f2',
        'tertiary-fixed-dim': '#ffb3ad',
        'on-error-container': '#93000a',
        'on-error': '#ffffff',
        'surface-bright': '#f9f9fb',
        'on-primary-container': '#8fe2ba',
        'surface-container': '#eeeef0',
        'inverse-surface': '#2f3132',
        'inverse-primary': '#84d7af',
        'surface-container-low': '#f3f3f5',
        'on-tertiary-fixed-variant': '#76312d',
        secondary: { DEFAULT: '#735c00', container: '#fed65b' },
        'on-secondary': '#ffffff',
        'on-secondary-container': '#745c00',
        'on-background': '#1a1c1d',
        'on-secondary-fixed-variant': '#574500',
        'on-primary-fixed': '#002114',
        'on-primary-fixed-variant': '#005137',
        'surface-variant': '#e2e2e4',
        'primary-container': '#006747',
        outline: '#6f7a72',
        primary: { DEFAULT: '#004d34', fixed: '#a0f4ca', 'fixed-dim': '#84d7af' },
        'on-tertiary-container': '#ffc3bd',
        'tertiary-fixed': '#ffdad6',
        'surface-container-high': '#e8e8ea',
        'tertiary-container': '#8e433e',
        tertiary: '#712c29',
        background: '#f9f9fb',
        'on-tertiary': '#ffffff',
        'secondary-fixed': '#ffe088',
        'secondary-fixed-dim': '#e9c349',
        'on-surface': '#1a1c1d',
        'surface-container-lowest': '#ffffff',
        'error-container': '#ffdad6',
        'surface-tint': '#0b6c4b',
        'on-surface-variant': '#3f4943',
        'surface-dim': '#d9dadc'
      },
      borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem', xl: '0.75rem', full: '9999px' },
      spacing: {
        unit: '8px',
        gutter: '16px',
        'container-margin': '24px',
        'touch-target-min': '44px'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        thai: ['"Noto Sans Thai"', '"Inter"', 'sans-serif'],
        'label-sm': ['Inter'],
        display: ['Inter'],
        'headline-lg': ['Inter'],
        'body-lg': ['Inter'],
        'headline-lg-mobile': ['Inter'],
        'headline-md': ['Inter'],
        'body-md': ['Inter']
      },
      fontSize: {
        'label-sm': ['13px', { lineHeight: '18px', fontWeight: '500' }],
        display: ['40px', { lineHeight: '48px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'headline-lg-mobile': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }]
      },
      maxWidth: { lg: '32rem' }
    }
  },
  plugins: []
};
`);

// ---------- global.css: helper classes from index.html -----------
let css = readFileSync(`${root}/src/styles/global.css`, 'utf8');
const helpers = `

/* === Helpers ported from the original Sawasdee Companion UI === */
.material-symbols-outlined {
  font-family: 'Material Symbols Outlined';
  font-weight: normal;
  font-style: normal;
  font-size: 24px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  vertical-align: middle;
}
html.dark body { background: #1a1c1d; color: #f0f0f2; }
.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}
html.dark .glass-card { background: rgba(47, 49, 50, 0.6); }
.hide-scrollbar::-webkit-scrollbar { display: none; }
.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
.premium-shadow { box-shadow: 0 10px 30px -5px rgba(11, 108, 75, 0.08); }
.scanner-line { animation: scan 3s linear infinite; }
@keyframes scan {
  0% { transform: translateY(0); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(100%); opacity: 0; }
}
.premium-shimmer {
  background: linear-gradient(135deg, #fed65b 0%, #ffe088 50%, #e9c349 100%);
  background-size: 200% 200%;
  animation: shimmer-effect 3s infinite linear;
}
@keyframes shimmer-effect {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
`;
if (!css.includes('Material Symbols Outlined')) {
  writeFileSync(`${root}/src/styles/global.css`, css + helpers);
}

// ---------- BaseLayout: add Material Symbols + Inter fonts, keep ClientRouter/no-FOUC -----------
const layout = `---
import '../styles/global.css';
import { ClientRouter } from 'astro:transitions';
import AppShell from '../components/AppShell.astro';

interface Props {
  title: string;
  description?: string;
  activeTab?: 'home' | 'situations' | 'practice' | 'ocr' | 'profile';
}

const {
  title,
  description = 'Sawasdee Companion — a practice-first hub for learning spoken and written Thai.',
  activeTab
} = Astro.props;

const siteName = 'Sawasdee Companion';
const fullTitle = title === siteName ? title : \`\${title} · \${siteName}\`;
---
<!doctype html>
<html lang="en" class="light">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="generator" content={Astro.generator} />
    <title>{fullTitle}</title>
    <meta name="description" content={description} />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <meta name="theme-color" content="#004d34" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#0b6c4b" media="(prefers-color-scheme: dark)" />
    <meta name="color-scheme" content="light dark" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={fullTitle} />
    <meta property="og:description" content={description} />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Thai:wght@400;500;700&display=swap"
      rel="stylesheet"
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
      rel="stylesheet"
    />
    <ClientRouter />

    <script is:inline>
      (function () {
        try {
          var s = localStorage.getItem('sawatdi:theme');
          var m = window.matchMedia('(prefers-color-scheme: dark)').matches;
          var dark = s === 'dark' || ((!s || s === 'system') && m);
          if (dark) document.documentElement.classList.replace('light', 'dark');
        } catch (e) {}
      })();
    </script>
  </head>
  <body class="bg-background text-on-background min-h-screen">
    <AppShell activeTab={activeTab}><slot /></AppShell>
  </body>
</html>
`;
writeFileSync(`${root}/src/layouts/BaseLayout.astro`, layout);

console.log('wrote deploy config + helpers + base layout');
