// Wire i18n into layout, switcher, and locale-prefixed pages.
import { writeFileSync, mkdirSync, rmSync, existsSync, readdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';

const root = 'c:/Users/user/Downloads/Sawatdi';
const W = (rel, c) => { const p = join(root, rel); mkdirSync(join(p, '..'), { recursive: true }); writeFileSync(p, c, 'utf8'); };

// ---------- LanguageSwitcherReact.tsx ----------
W('src/components/LanguageSwitcherReact.tsx', `import { useEffect, useState } from 'react';
import { locales, type Locale } from '../i18n/ui.js';

interface Props {
  current: Locale;
  path: string;            // path WITHOUT the locale prefix, e.g. '/situations'
  labels: Record<Locale, string>;
}

export default function LanguageSwitcher({ current, path, labels }: Props) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<Locale>(current);

  useEffect(() => { setValue(current); }, [current]);

  function choose(next: Locale) {
    setOpen(false);
    if (next === value) return;
    document.cookie = \`sawatdi:lang=\${next}; path=/; max-age=31536000; samesite=Lax\`;
    const p = path.startsWith('/') ? path : '/' + path;
    const target = \`/\${next}\${p === '/' ? '' : p}\`;
    window.location.assign(target || \`/\${next}\`);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={labels[current] ?? 'Language'}
        className="w-9 h-9 rounded-full inline-flex items-center justify-center text-primary hover:bg-primary/10 transition-colors uppercase text-xs font-bold"
        title={labels[current]}
      >
        {value}
      </button>
      {open && (
        <>
          <button className="fixed inset-0 z-40 cursor-default" aria-hidden="true" onClick={() => setOpen(false)} />
          <ul role="listbox" className="absolute right-0 mt-2 z-50 w-40 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/30 overflow-hidden">
            {locales.map((lc) => (
              <li key={lc}>
                <button
                  type="button"
                  role="option"
                  aria-selected={lc === value}
                  onClick={() => choose(lc)}
                  className={\`w-full text-left px-3 py-2 text-sm flex items-center justify-between hover:bg-surface-container \${lc === value ? 'text-primary font-semibold' : 'text-on-surface'}\`}
                >
                  <span>{labels[lc]}</span>
                  <span className="text-xs opacity-60 uppercase">{lc}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
`);

// ---------- BaseLayout.astro: locale-aware ----------
W('src/layouts/BaseLayout.astro', `---
import '../styles/global.css';
import { ClientRouter } from 'astro:transitions';
import AppShell from '../components/AppShell.astro';
import { useTranslations, type Locale, locales, defaultLocale } from '../i18n/ui.js';

interface Props {
  title: string;
  titleKey?: string;
  description?: string;
  activeTab?: 'home' | 'situations' | 'practice' | 'ocr' | 'profile';
  locale: Locale;
}

const {
  title,
  titleKey,
  description = 'Sawasdee Companion — a practice-first hub for learning spoken and written Thai.',
  activeTab,
  locale
} = Astro.props;

const t = useTranslations(locale);
const pageTitle = titleKey ? t(titleKey) : title;
const siteName = t('app.name');
const fullTitle = pageTitle === siteName ? pageTitle : \`\${pageTitle} · \${siteName}\`;

// alternate locale links
const here = Astro.url.pathname.replace(/^\\/(en|fr|de)\\/?/, '/');
const alternates = locales.map((lc) => ({ lc, href: \`/\${lc}\${here === '/' ? '' : here}\` }));
---
<!doctype html>
<html lang={locale} class="light">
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
    <meta property="og:locale" content={locale} />
    <meta property="og:title" content={fullTitle} />
    <meta property="og:description" content={description} />
    {alternates.map((a) => <link rel="alternate" hreflang={a.lc} href={a.href} />)}
    <link rel="alternate" hreflang="x-default" href={\`/\${defaultLocale}\${here === '/' ? '' : here}\`} />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Thai:wght@400;500;700&display=swap" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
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
    <AppShell activeTab={activeTab} locale={locale}><slot /></AppShell>
  </body>
</html>
`);

// ---------- AppShell.astro: locale-aware nav ----------
W('src/components/AppShell.astro', `---
import ThemeToggleReact from './ThemeToggleReact.tsx';
import LanguageSwitcherReact from './LanguageSwitcherReact.tsx';
import { useTranslations, type Locale, localePath } from '../i18n/ui.js';

interface Props {
  activeTab?: 'home' | 'situations' | 'practice' | 'ocr' | 'profile';
  locale: Locale;
}
const { activeTab = 'home', locale } = Astro.props;
const t = useTranslations(locale);

const navItems = [
  { id: 'home', labelKey: 'nav.home', icon: 'home', path: '/' },
  { id: 'situations', labelKey: 'nav.situations', icon: 'explore', path: '/situations' },
  { id: 'practice', labelKey: 'nav.practice', icon: 'calendar_today', path: '/practice' },
  { id: 'ocr', labelKey: 'nav.ocr', icon: 'camera_enhance', path: '/ocr' },
  { id: 'profile', labelKey: 'nav.profile', icon: 'person', path: '/profile' }
] as const;

const labels = {
  en: t('language.en'),
  fr: t('language.fr'),
  de: t('language.de')
};
---
<div class="min-h-screen pb-24">
  <header class="bg-surface/80 backdrop-blur-md sticky top-0 z-50 shadow-sm flex justify-between items-center px-container-margin w-full h-14">
    <div class="flex items-center gap-3">
      <button aria-label={t('action.menu')} class="transition-all duration-300 ease-in-out active:scale-95 text-primary">
        <span class="material-symbols-outlined">menu</span>
      </button>
      <h1 class="font-headline-md text-headline-md font-bold text-primary">{t('app.name')}</h1>
    </div>
    <div class="flex items-center gap-2">
      <LanguageSwitcherReact client:idle current={locale} path={Astro.url.pathname.replace(/^\\/(en|fr|de)\\/?/, '/')} labels={labels} />
      <ThemeToggleReact client:idle />
      <a href={localePath(locale, '/profile')} aria-label={t('nav.profile')} class="w-9 h-9 rounded-full overflow-hidden border-2 border-primary-fixed active:scale-95 cursor-pointer inline-flex items-center justify-center bg-surface-container text-primary">
        <span class="material-symbols-outlined">person</span>
      </a>
    </div>
  </header>

  <slot />

  <nav aria-label={t('language.label')} class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface/80 backdrop-blur-md rounded-t-xl shadow-[0_-4px_20px_0_rgba(11,108,75,0.04)]">
    {navItems.map((item) => {
      const isActive = activeTab === item.id;
      return (
        <a
          href={localePath(locale, item.path)}
          aria-current={isActive ? 'page' : undefined}
          class:list={[
            'transition-transform duration-200 active:scale-90 flex flex-col items-center justify-center',
            isActive ? 'bg-primary-container text-on-primary-container rounded-full px-4 py-1' : 'text-on-surface-variant hover:text-primary'
          ]}
        >
          <span class="material-symbols-outlined" style={isActive ? "font-variation-settings: 'FILL' 1" : "font-variation-settings: 'FILL' 0"}>{item.icon}</span>
          <span class="font-label-sm text-label-sm">{t(item.labelKey)}</span>
        </a>
      );
    })}
  </nav>
</div>
`);

console.log('layout + shell + switcher wired');
