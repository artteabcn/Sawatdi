// Move screens to [locale]/, localize them, add a root locale-negotiating index.astro.
import { writeFileSync, mkdirSync, rmSync, readdirSync, renameSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = 'c:/Users/user/Downloads/Sawatdi';
const W = (rel, c) => { const p = join(root, rel); mkdirSync(join(p, '..'), { recursive: true }); writeFileSync(p, c, 'utf8'); };

const shell = (body, titleKey, activeTab, locale) => `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { useTranslations, type Locale } from '../../i18n/ui.js';

interface Props { locale: Locale; }
const { locale } = Astro.props as Props;
const t = useTranslations(locale);
---
<BaseLayout locale={locale} titleKey="${titleKey}" activeTab="${activeTab}">
${body}
</BaseLayout>
`;

// Root locale negotiator (pure-static): cookie -> Accept-Language -> default. JS redirect.
W('src/pages/index.astro', `---
import { negotiateLocale, defaultLocale, locales } from '../i18n/ui.js';

// Purely informative at build time; the real redirect happens client-side
// (see the inline script below) so this page works as a static prerender.
const detectCode = \`
  (function () {
    try {
      var cookie = document.cookie;
      var LOCALE_COOKIE = 'sawatdi:lang';
      function pick(lc) { return ['en','fr','de'].indexOf(lc) >= 0 ? lc : null; }
      function fromCookie() {
        var pair = cookie.split(';').map(function (s) { return s.trim(); }).filter(function (s) { return s.indexOf(LOCALE_COOKIE + '=') === 0; })[0];
        if (pair) { var v = pair.split('=').slice(1).join('='); return pick(v); }
        return null;
      }
      function fromAL() {
        var al = (navigator.languages || [navigator.language || '']).join(',');
        for (var i = 0; i < al.split(',').length; i++) {
          var tag = al.split(',')[i].split(';')[0].trim().toLowerCase().split('-')[0];
          if (pick(tag)) return tag;
        }
        return null;
      }
      var lc = fromCookie() || fromAL() || 'en';
      var p = location.pathname.replace(/\/(en|fr|de)(\/|\$)/, '/') || '/';
      var target = '/' + lc + (p === '/' ? '' : p);
      var here = location.pathname.replace(/\/$/, '');
      if (here !== '/' + lc && here !== '/' + lc + '/' && here !== '') {
        location.replace(target);
      } else {
        location.replace('/' + lc);
      }
    } catch (e) {
      location.replace('/en');
    }
  })();
\`;
---
<!doctype html>
<html lang="en"><head>
<meta charset="utf-8" />
<meta http-equiv="refresh" content="0; url=/en" />
<title>Sawasdee Companion</title>
<meta name="robots" content="noindex" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<script is:inline set:html={detectCode} />
<style>html,body{margin:0;background:#f9f9fb}</style>
</head><body></body></html>
`);

// ---------- [locale]/index.astro (Dashboard) ----------
W('src/pages/[locale]/index.astro', `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { useTranslations, type Locale } from '../../i18n/ui.js';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'fr' } }, { params: { locale: 'de' } }];
}

interface Props { locale: Locale; }
const { locale } = Astro.props;
const t = useTranslations(locale);
const cats = [
  { icon: 'restaurant', key: 'home.categories.food', href: '/situations' },
  { icon: 'flight', key: 'home.categories.travel', href: '/situations' },
  { icon: 'ecg_heart', key: 'home.categories.essentials', href: '/lessons' },
  { icon: 'groups', key: 'home.categories.social', href: '/situations' }
];
const favs = [
  { bg: 'bg-secondary-fixed', titleKey: 'home.fav1.title', subKey: 'home.fav1.sub', color: 'text-secondary' },
  { bg: 'bg-primary-fixed', titleKey: 'home.fav2.title', subKey: 'home.fav2.sub', color: 'text-primary' },
  { bg: 'bg-tertiary-fixed', titleKey: 'home.fav3.title', subKey: 'home.fav3.sub', color: 'text-tertiary' }
];
---
<BaseLayout locale={locale} titleKey="app.name" activeTab="home">
  <main class="px-container-margin mt-6 space-y-8 max-w-lg mx-auto">
    <div class="relative group">
      <div class="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline">
        <span class="material-symbols-outlined">search</span>
      </div>
      <input
        class="w-full h-12 pl-12 pr-4 bg-surface-container rounded-full border-none focus:ring-2 focus:ring-primary transition-all duration-300 font-body-md text-body-md placeholder:text-on-surface-variant"
        placeholder={t('search.placeholder')}
        type="search"
        name="q"
        aria-label={t('search.aria')}
      />
    </div>

    <section>
      <a href={`/\${locale}/situations`} class="block relative overflow-hidden rounded-[24px] bg-primary text-on-primary p-6 shadow-xl transition-all duration-300 active:scale-[0.98] cursor-pointer group">
        <div class="absolute -right-10 -top-10 w-40 h-40 bg-primary-fixed opacity-10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
        <div class="relative z-10 flex flex-col h-full">
          <span class="font-label-sm text-label-sm uppercase tracking-widest opacity-80 mb-2">{t('home.nextLesson.label')}</span>
          <h2 class="font-headline-lg-mobile text-headline-lg-mobile font-bold mb-4">{t('home.nextLesson.title')}</h2>
          <div class="flex items-center gap-4 mb-6">
            <div class="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
              <div class="h-full bg-secondary-container w-[65%] rounded-full"></div>
            </div>
            <span class="font-label-sm text-label-sm">{t('home.nextLesson.progress')}</span>
          </div>
          <div class="flex justify-between items-center mt-auto">
            <span class="bg-on-primary text-primary px-6 py-2 rounded-full font-label-sm text-label-sm font-bold shadow-lg transition-transform active:scale-95">{t('action.continue')}</span>
            <div class="flex -space-x-2">
              <div class="w-8 h-8 rounded-full border-2 border-primary bg-primary-container flex items-center justify-center"><span class="material-symbols-outlined text-[16px]">local_fire_department</span></div>
              <div class="w-8 h-8 rounded-full border-2 border-primary bg-secondary flex items-center justify-center"><span class="material-symbols-outlined text-[16px]">emoji_events</span></div>
            </div>
          </div>
        </div>
      </a>
    </section>

    <section>
      <div class="grid grid-cols-4 gap-4">
        {cats.map((c) => (
          <a href={\`/\${locale}\${c.href}\`} class="flex flex-col items-center gap-2 group">
            <div class="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center transition-all duration-300 group-hover:bg-primary-container group-hover:text-on-primary-container text-primary">
              <span class="material-symbols-outlined">{c.icon}</span>
            </div>
            <span class="font-label-sm text-label-sm text-on-surface-variant group-hover:text-primary transition-colors">{t(c.key)}</span>
          </a>
        ))}
      </div>
    </section>

    <section>
      <div class="bg-surface-container-lowest rounded-[24px] p-6 border border-outline-variant/30 shadow-sm relative overflow-hidden group">
        <div class="absolute top-0 right-0 p-4"><span class="material-symbols-outlined text-secondary opacity-20 text-4xl transform -rotate-12 group-hover:rotate-0 transition-transform">format_quote</span></div>
        <h3 class="font-label-sm text-label-sm text-primary mb-4 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>{t('home.expression.title')}
        </h3>
        <div class="space-y-1 mb-6">
          <h4 class="font-headline-md text-headline-md font-bold text-on-surface">{t('home.expression.phrase')}</h4>
          <p class="font-body-md text-body-md text-on-surface-variant italic">{t('home.expression.meaning')}</p>
        </div>
        <div class="flex items-center justify-between">
          <div class="flex gap-2">
            <button type="button" class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center transition-transform active:scale-90" aria-label={t('action.play')}><span class="material-symbols-outlined">volume_up</span></button>
            <button type="button" class="w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center transition-transform active:scale-90" aria-label={t('action.star')}><span class="material-symbols-outlined">favorite</span></button>
          </div>
          <a href={\`/\${locale}/lessons\`} class="text-primary font-label-sm text-label-sm font-bold px-4 py-2 hover:bg-primary-container/20 rounded-full transition-colors">{t('action.learnMore')}</a>
        </div>
      </div>
    </section>

    <section>
      <div class="flex justify-between items-center mb-4">
        <h3 class="font-headline-md text-headline-md font-bold text-on-surface">{t('home.favorites.title')}</h3>
        <a href={\`/\${locale}/situations\`} class="text-primary font-label-sm text-label-sm font-bold">{t('action.seeAll')}</a>
      </div>
      <div class="flex overflow-x-auto gap-4 hide-scrollbar pb-2 -mx-6 px-6">
        {favs.map((fav) => (
          <div class:list={[\`min-w-[160px] p-4 \${fav.bg} rounded-2xl shadow-sm transition-all duration-300 active:scale-95\`]}>
            <span class:list={[\`material-symbols-outlined \${fav.color} mb-3\`]}>star</span>
            <p class="font-label-sm text-label-sm font-bold text-on-secondary-fixed mb-1">{t(fav.titleKey)}</p>
            <p class="text-[11px] opacity-80">{t(fav.subKey)}</p>
          </div>
        ))}
      </div>
    </section>
  </main>
</BaseLayout>
`);

// ---------- [locale]/situations.astro ----------
const situations = [
  ['soup_kitchen','Restaurant',4],['medical_services','Hospital',2],['bed','Hotel',3],
  ['directions_car','Taxi',5],['shopping_bag','Shopping',6],['favorite','Dating',3],
  ['vpn_key','Renting',4],['account_balance','Bank',2],['groups','Family',5],
  ['flight','Airport',3],['bolt','Utilities',2],['package_2','Delivery',4]
];
W('src/pages/[locale]/situations.astro', `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { useTranslations, type Locale } from '../../i18n/ui.js';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'fr' } }, { params: { locale: 'de' } }];
}
const { locale } = Astro.props as { locale: Locale };
const t = useTranslations(locale);
const situations = ${JSON.stringify(situations)};
---
<BaseLayout locale={locale} titleKey="situations.title" activeTab="situations">
  <main class="max-w-[1200px] mx-auto px-container-margin pt-8">
    <div class="mb-10 text-center md:text-left">
      <h2 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">{t('situations.title')}</h2>
      <p class="font-body-md text-body-md text-on-surface-variant max-w-xl">{t('situations.subtitle')}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-12">
      <div class="md:col-span-2 relative h-64 rounded-3xl overflow-hidden premium-shadow group cursor-pointer transition-transform duration-500 hover:scale-[1.01]">
        <div class="absolute inset-0 z-10 bg-gradient-to-t from-primary/90 to-transparent"></div>
        <div class="absolute inset-0 z-0 bg-surface-container-high"></div>
        <div class="absolute bottom-0 left-0 z-20 p-8">
          <span class="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-label-sm text-label-sm mb-3">{t('situations.challenge.badge')}</span>
          <h3 class="font-headline-md text-headline-md text-white mb-2">{t('situations.challenge.title')}</h3>
          <p class="text-white/80 font-body-md text-body-md">{t('situations.challenge.sub')}</p>
        </div>
      </div>
      <div class="bg-primary-container text-on-primary-container rounded-3xl p-8 premium-shadow flex flex-col justify-between">
        <div>
          <h4 class="font-headline-md text-headline-md mb-2">{t('situations.streak')}</h4>
          <p class="opacity-90 font-body-md text-body-md">{t('situations.streak.body')}</p>
        </div>
        <div class="flex items-end justify-between">
          <span class="text-5xl font-bold">5</span>
          <div class="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center"><span class="material-symbols-outlined text-on-secondary-container">bolt</span></div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-gutter pb-4">
      {situations.map((item) => (
        <button type="button" class="group bg-surface-container-lowest rounded-[24px] p-6 premium-shadow border border-outline-variant/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col items-center text-center w-full">
          <div class="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 transition-colors group-hover:bg-primary group-hover:text-white">
            <span class="material-symbols-outlined text-3xl">{item[0]}</span>
          </div>
          <h3 class="font-headline-md text-[18px] text-on-surface mb-1">{item[1]}</h3>
          <p class="font-label-sm text-label-sm text-on-surface-variant">{item[2]} {t('situations.modules')}</p>
        </button>
      ))}
    </div>
  </main>
</BaseLayout>
`);

// ---------- [locale]/practice.astro ----------
W('src/pages/[locale]/practice.astro', `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import ProgressReact from '../../components/ProgressReact.tsx';
import { useTranslations, type Locale } from '../../i18n/ui.js';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'fr' } }, { params: { locale: 'de' } }];
}
const { locale } = Astro.props as { locale: Locale };
const t = useTranslations(locale);
---
<BaseLayout locale={locale} titleKey="nav.practice" activeTab="practice">
  <main class="max-w-[1200px] mx-auto px-container-margin pt-8">
    <section class="mb-10">
      <div class="glass-card rounded-[24px] p-6 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm border border-white/40">
        <div class="flex-1">
          <h2 class="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-2">{t('practice.welcome')}</h2>
          <p class="font-body-md text-body-md text-on-surface-variant">{t('practice.subtitle')}</p>
        </div>
        <div class="bg-secondary-container text-on-secondary-container px-6 py-4 rounded-[20px] flex items-center gap-4 shadow-sm transition-transform hover:scale-[1.02]">
          <div class="relative">
            <span class="material-symbols-outlined text-[40px] text-secondary" style="font-variation-settings: 'FILL' 1">local_fire_department</span>
            <div class="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full animate-pulse"></div>
          </div>
          <div>
            <div class="font-headline-md text-headline-md font-bold leading-none">12</div>
            <div class="font-label-sm text-label-sm uppercase tracking-wider opacity-80">{t('practice.streak')}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="mb-10" aria-label={t('practice.stat.completed')}>
      <ProgressReact client:visible />
    </section>

    <section class="grid grid-cols-1 md:grid-cols-12 gap-6 pb-4">
      <div class="md:col-span-8 group relative overflow-hidden bg-primary-container rounded-[24px] p-8 text-white shadow-lg transition-all duration-300 hover:-translate-y-1">
        <div class="absolute top-0 right-0 p-8 opacity-20 pointer-events-none"><span class="material-symbols-outlined text-[120px]">emoji_events</span></div>
        <div class="relative z-10">
          <span class="inline-block bg-primary/20 backdrop-blur-md px-3 py-1 rounded-full font-label-sm text-label-sm mb-4">{t('practice.goal.badge')}</span>
          <h3 class="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg font-bold mb-2">{t('practice.goal.title')}</h3>
          <p class="font-body-md text-body-md text-white/90 mb-8 max-w-md">{t('practice.goal.body')}</p>
          <div class="flex flex-col gap-4">
            <div class="flex justify-between items-end font-label-sm text-label-sm"><span>{t('practice.goal.progress')}</span><span class="font-bold">{t('practice.goal.progressLabel')}</span></div>
            <div class="h-3 w-full bg-primary/20 rounded-full overflow-hidden"><div class="h-full bg-white rounded-full w-[60%] shadow-[0_0_15px_rgba(255,255,255,0.4)]"></div></div>
            <a href={\`/\${locale}/flashcards\`} class="mt-4 bg-white text-primary font-bold px-8 py-4 rounded-full w-fit flex items-center gap-2 active:scale-95 shadow-md">
              {t('action.continueChallenge')} <span class="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>

      <div class="md:col-span-4 bg-tertiary-container rounded-[24px] p-6 text-white shadow-sm flex flex-col transition-all duration-300 hover:-translate-y-1">
        <div class="mb-auto">
          <div class="w-12 h-12 bg-tertiary rounded-xl flex items-center justify-center mb-4"><span class="material-symbols-outlined text-white" style="font-variation-settings: 'FILL' 1">history</span></div>
          <h3 class="font-headline-md text-headline-md font-bold mb-1">{t('practice.review.title')}</h3>
          <p class="font-body-md text-body-md opacity-80 mb-6">{t('practice.review.body')}</p>
        </div>
        <a href={\`/\${locale}/quizzes\`} class="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95">{t('action.startReview')}</a>
      </div>

      <a href={\`/\${locale}/flashcards\`} class="md:col-span-4 glass-card border border-white rounded-[24px] p-6 shadow-sm flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:bg-white">
        <div class="flex items-center gap-4"><div class="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined text-primary">style</span></div><h4 class="font-headline-md text-headline-md font-semibold">{t('practice.tools.flashcards')}</h4></div>
        <p class="font-body-md text-body-md text-on-surface-variant">{t('practice.tools.flashcards.body')}</p>
      </a>

      <a href={\`/\${locale}/quizzes\`} class="md:col-span-4 glass-card border border-white rounded-[24px] p-6 shadow-sm flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:bg-white">
        <div class="flex items-center gap-4"><div class="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined text-secondary">headset</span></div><h4 class="font-headline-md text-headline-md font-semibold">{t('practice.tools.quizzes')}</h4></div>
        <p class="font-body-md text-body-md text-on-surface-variant">{t('practice.tools.quizzes.body')}</p>
      </a>

      <a href={\`/\${locale}/about\`} class="md:col-span-4 glass-card border border-white rounded-[24px] p-6 shadow-sm flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:bg-white">
        <div class="flex items-center gap-4"><div class="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center"><span class="material-symbols-outlined text-error">mic</span></div><h4 class="font-headline-md text-headline-md font-semibold">{t('practice.tools.speaking')}</h4></div>
        <p class="font-body-md text-body-md text-on-surface-variant">{t('practice.tools.speaking.body')}</p>
      </a>
    </section>
  </main>
</BaseLayout>
`);

// ---------- [locale]/ocr.astro ----------
const words = [
  ['ยินดี','yin-dee','Welcome'],
  ['ต้อนรับ','dton-rub','To receive'],
  ['ประเทศไทย','pra-tet Thai','Thailand']
];
W('src/pages/[locale]/ocr.astro', `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { useTranslations, type Locale } from '../../i18n/ui.js';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'fr' } }, { params: { locale: 'de' } }];
}
const { locale } = Astro.props as { locale: Locale };
const t = useTranslations(locale);
const words = ${JSON.stringify(words)};
---
<BaseLayout locale={locale} titleKey="ocr.title" activeTab="ocr">
  <main class="max-w-[1200px] mx-auto px-container-margin pt-6">
    <section class="relative aspect-[3/4] md:aspect-video w-full rounded-3xl overflow-hidden shadow-2xl bg-black border-4 border-surface-container-highest group">
      <div class="absolute inset-0 z-0 bg-gradient-to-br from-primary-container/30 to-black opacity-80"></div>
      <div class="absolute inset-x-0 top-0 h-1 bg-primary-fixed-dim/50 scanner-line z-10 shadow-[0_0_15px_rgba(132,215,175,0.8)]"></div>
      <div class="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-xl z-20"></div>
      <div class="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-xl z-20"></div>
      <div class="absolute bottom-8 left-8 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-xl z-20"></div>
      <div class="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-xl z-20"></div>

      <div class="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-8 z-30 px-8">
        <button type="button" class="w-12 h-12 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary active:scale-90" aria-label={t('action.library')}><span class="material-symbols-outlined">photo_library</span></button>
        <button type="button" class="group relative flex items-center justify-center" aria-label={t('action.capture')}>
          <div class="absolute inset-0 bg-primary/20 rounded-full scale-125 animate-ping"></div>
          <div class="w-20 h-20 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary-container active:scale-95 border-4 border-on-primary/30"><span class="material-symbols-outlined !text-4xl">camera_enhance</span></div>
        </button>
        <button type="button" class="w-12 h-12 rounded-full glass-card flex items-center justify-center text-on-surface-variant hover:text-primary active:scale-90" aria-label={t('action.flash')}><span class="material-symbols-outlined">flash_on</span></button>
      </div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div class="bg-primary/20 border border-primary/50 text-black font-bold py-1 px-4 rounded-lg backdrop-blur-sm animate-pulse font-thai">{t('ocr.thai')}</div>
      </div>
    </section>

    <section class="mt-8 mb-12 transition-all duration-500">
      <div class="bg-surface-container-lowest rounded-[24px] p-6 shadow-sm border border-outline-variant/30">
        <div class="flex justify-between items-start mb-6">
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-primary"><span class="material-symbols-outlined">translate</span><span class="font-label-sm text-label-sm uppercase tracking-wider">{t('ocr.analysis')}</span></div>
            <h2 class="font-headline-md text-headline-md text-on-surface">{t('ocr.detected')}</h2>
          </div>
          <div class="flex gap-2">
            <button type="button" class="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors" aria-label={t('ocr.readAloud')}><span class="material-symbols-outlined text-primary">volume_up</span></button>
            <button type="button" class="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors" aria-label={t('action.star')}><span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1">star</span></button>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-4">
            <div class="p-5 bg-surface-container-low rounded-2xl border border-outline-variant/20">
              <p class="text-3xl font-bold text-primary mb-2 tracking-wide leading-relaxed font-thai">{t('ocr.thai')}</p>
              <p class="text-on-surface-variant italic font-body-md text-body-md">{t('ocr.rt')}</p>
            </div>
            <div class="p-5 bg-primary-container rounded-2xl"><p class="text-white font-headline-md text-headline-md font-semibold">{t('ocr.translation')}</p></div>
          </div>
          <div class="space-y-4">
            <h3 class="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-widest px-1">{t('ocr.wordbyword')}</h3>
            <div class="space-y-3">
              {words.map((w) => (
                <div class="flex items-center justify-between p-3 bg-surface hover:bg-surface-container transition-colors rounded-xl border border-outline-variant/10">
                  <div class="flex flex-col"><span class="text-primary font-bold text-lg font-thai">{w[0]}</span><span class="text-xs text-on-surface-variant">{w[1]}</span></div>
                  <span class="text-on-surface font-medium">{w[2]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</BaseLayout>
`);

// ---------- [locale]/profile.astro ----------
const tools = [
  ['bookmark','profile.tools.favorites','profile.tools.favorites.badge', true, false],
  ['download_for_offline','profile.tools.downloads','profile.tools.downloads.badge', false, false],
  ['credit_card','profile.tools.subscription','profile.tools.subscription.badge', false, false],
  ['settings','profile.tools.settings', null, false, true]
];
W('src/pages/[locale]/profile.astro', `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { useTranslations, type Locale } from '../../i18n/ui.js';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'fr' } }, { params: { locale: 'de' } }];
}
const { locale } = Astro.props as { locale: Locale };
const t = useTranslations(locale);
const tools = ${JSON.stringify(tools)};
---
<BaseLayout locale={locale} titleKey="nav.profile" activeTab="profile">
  <main class="pt-8 px-container-margin max-w-[1200px] mx-auto">
    <section class="flex flex-col items-center mb-8">
      <div class="relative mb-4 group">
        <div class="w-24 h-24 rounded-full overflow-hidden shadow-xl ring-4 ring-primary-fixed ring-offset-2 transition-transform duration-500 group-hover:scale-105 bg-primary-container flex items-center justify-center">
          <span class="material-symbols-outlined text-white text-5xl" style="font-variation-settings: 'FILL' 1">person</span>
        </div>
        <div class="absolute -bottom-1 -right-1 premium-shimmer px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
          <span class="material-symbols-outlined text-[14px] font-bold text-black" style="font-variation-settings: 'FILL' 1">workspace_premium</span>
          <span class="font-label-sm text-[10px] font-bold tracking-wider uppercase text-black">Premium</span>
        </div>
      </div>
      <h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold">{t('profile.name')}</h2>
      <p class="font-body-md text-on-surface-variant mb-4">{t('profile.level')}</p>
      <div class="w-full max-w-md bg-primary-container/10 p-4 rounded-xl flex items-center justify-between">
        <div class="flex flex-col"><span class="font-label-sm text-on-surface-variant">{t('profile.dailyStreak')}</span><span class="font-headline-md text-primary font-bold">14</span></div>
        <div class="h-12 w-px bg-outline-variant"></div>
        <div class="flex flex-col"><span class="font-label-sm text-on-surface-variant">{t('profile.nextMilestone')}</span><span class="font-headline-md text-secondary font-bold">500 XP</span></div>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div class="glass-card p-5 rounded-[24px] shadow-sm flex flex-col items-center text-center">
        <div class="w-12 h-12 rounded-full bg-primary-container text-white flex items-center justify-center mb-3"><span class="material-symbols-outlined">menu_book</span></div>
        <span class="font-headline-md text-headline-md font-bold text-on-surface">1,248</span><span class="font-label-sm text-on-surface-variant">{t('profile.stats.words')}</span>
      </div>
      <div class="glass-card p-5 rounded-[24px] shadow-sm flex flex-col items-center text-center">
        <div class="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-3"><span class="material-symbols-outlined">event_available</span></div>
        <span class="font-headline-md text-headline-md font-bold text-on-surface">42</span><span class="font-label-sm text-on-surface-variant">{t('profile.stats.days')}</span>
      </div>
      <div class="glass-card p-5 rounded-[24px] shadow-sm flex flex-col items-center text-center">
        <div class="w-12 h-12 rounded-full bg-tertiary-container/20 text-tertiary-container flex items-center justify-center mb-3"><span class="material-symbols-outlined">target</span></div>
        <span class="font-headline-md text-headline-md font-bold text-on-surface">94.2%</span><span class="font-label-sm text-on-surface-variant">{t('profile.stats.accuracy')}</span>
      </div>
    </section>

    <section class="space-y-3 mb-8">
      <h3 class="font-label-sm text-on-surface-variant px-2 uppercase tracking-widest">{t('profile.tools')}</h3>
      <div class="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-outline-variant/30">
        {tools.map((item) => (
          <button type="button" class:list={['w-full flex items-center justify-between p-4 hover:bg-surface-container transition-colors', !item[4] && 'border-b border-outline-variant/20']}>
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-primary/5 text-primary flex items-center justify-center">
                <span class="material-symbols-outlined" style={item[3] ? "font-variation-settings: 'FILL' 1" : "font-variation-settings: 'FILL' 0"}>{item[0]}</span>
              </div>
              <span class="font-body-md font-medium text-on-surface">{t(item[1])}</span>
            </div>
            <div class="flex items-center gap-2">
              {item[2] && <span class="font-label-sm bg-primary/10 text-primary px-2 py-0.5 rounded-full">{t(item[2])}</span>}
              <span class="material-symbols-outlined text-outline">chevron_right</span>
            </div>
          </button>
        ))}
      </div>
    </section>

    <a href={\`/\${locale}\`} class="w-full h-14 bg-error-container text-on-error-container font-bold rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all mb-12">
      <span class="material-symbols-outlined">logout</span>{t('action.signOut')}
    </a>
  </main>
</BaseLayout>
`);

// ---------- [locale]/about.astro + privacy.astro + 404.astro ----------
W('src/pages/[locale]/about.astro', `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import ProgressReact from '../../components/ProgressReact.tsx';
import { useTranslations, type Locale } from '../../i18n/ui.js';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'fr' } }, { params: { locale: 'de' } }];
}
const { locale } = Astro.props as { locale: Locale };
const t = useTranslations(locale);
---
<BaseLayout locale={locale} titleKey="about.title" activeTab="home">
  <main class="max-w-[768px] mx-auto px-container-margin pt-8">
    <h2 class="font-headline-lg text-headline-lg font-bold text-on-surface mb-4">{t('about.title')}</h2>
    <p class="font-body-md text-body-md text-on-surface-variant mb-8 max-w-prose">{t('about.body')}</p>
    <h3 class="font-headline-md text-headline-md font-semibold text-on-surface mb-2">{t('about.progress')}</h3>
    <p class="font-label-sm text-label-sm text-on-surface-variant mb-4">{t('about.progressNote')}</p>
    <ProgressReact client:visible />
  </main>
</BaseLayout>
`);

W('src/pages/[locale]/privacy.astro', `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { useTranslations, type Locale } from '../../i18n/ui.js';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'fr' } }, { params: { locale: 'de' } }];
}
const { locale } = Astro.props as { locale: Locale };
const t = useTranslations(locale);
---
<BaseLayout locale={locale} titleKey="privacy.title" activeTab="home">
  <main class="max-w-[768px] mx-auto px-container-margin pt-8">
    <h2 class="font-headline-lg text-headline-lg font-bold text-on-surface mb-4">{t('privacy.title')}</h2>
    <p class="font-body-md text-body-md text-on-surface-variant max-w-prose">{t('privacy.body')}</p>
  </main>
</BaseLayout>
`);

W('src/pages/[locale]/404.astro', `---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { useTranslations, type Locale, localePath } from '../../i18n/ui.js';

export function getStaticPaths() {
  return [{ params: { locale: 'en' } }, { params: { locale: 'fr' } }, { params: { locale: 'de' } }];
}
const { locale } = Astro.props as { locale: Locale };
const t = useTranslations(locale);
---
<BaseLayout locale={locale} titleKey="notfound.title" activeTab="home">
  <section class="py-20 text-center">
    <p class="text-6xl font-bold text-primary">404</p>
    <h1 class="mt-4 text-2xl font-semibold text-on-surface">{t('notfound.title')}</h1>
    <p class="mt-2 text-on-surface-variant">{t('notfound.body')}</p>
    <a href={localePath(locale, '/')} class="btn-primary mt-6 inline-flex">{t('notfound.home')}</a>
  </section>
</BaseLayout>
`);

// ---------- Move flashcards/lessons/quizzes under [locale]/ -----------
function moveDir(srcRel, dstRel) {
  const src = join(root, srcRel);
  const dst = join(root, dstRel);
  if (!existsSync(src)) return;
  mkdirSync(join(dst, '..'), { recursive: true });
  // rename the directory; if dst exists, move file by file.
  if (existsSync(dst)) {
    for (const entry of readdirSync(src)) renameSync(join(src, entry), join(dst, entry));
    rmSync(src, { recursive: true });
  } else {
    renameSync(src, dst);
  }
}

// Delete old root screens that are now superseded by [locale]/ versions.
for (const f of ['index.astro','situations.astro','practice.astro','ocr.astro','profile.astro']) {
  const p = join(root, 'src/pages', f);
  if (existsSync(p)) rmSync(p);
}

console.log('locale pages created and old root screens removed');
