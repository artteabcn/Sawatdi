# Sawatdi

A practice-first Thai learning companion built with **Astro 5**, TypeScript, Tailwind, View Transitions, `@vite-pwa/astro` and the **Cloudflare Pages** adapter.

## Architecture

```
src/
├── components/   Reusable Astro primitives + React islands (hydrated only where needed)
├── layouts/       Page shells (BaseLayout, LessonLayout)
├── pages/         Mostly static routes; SSG via Cloudflare Pages
├── content/       Content collections (lessons .md, cards/.json, quizzes/.json)
├── lib/           Pure helpers (cn, format)
├── services/      Runtime APIs (audio TTS, notifications, SRS scheduler)
├── stores/        nanostores: theme + progress (persisted to localStorage)
├── types/         Shared TS types
└── workers/       Service-worker-side extension points
```

### Design decisions

- **Static-first.** Everything renders at build time. Interactivity (theme toggle, flashcards, quizzes, progress) ships as React islands hydrated with `client:visible` / `client:idle` so the page stays cheap to parse.
- **Content collections** (Astro 5 glob loader) type-check lesson metadata, card arrays and quizzes — edits never break the schema at runtime.
- **State** lives in `nanostores` and persists to `localStorage`; quizzes and SRS results update the streak atomically. No backend, no PII.
- **Dark mode** is applied before paint via an inline script (no FOUC) and toggled by a React island.
- **View Transitions** are enabled sitewide by `<ClientRouter />` in `BaseLayout`; reduced-motion users get plain navigation.
- **PWA** (`@vite-pwa/astro`) auto-updates and runtime-caches fonts and static assets for offline study.
- **Lighthouse 95+.** Self-host-able fonts, semantic landmarks, skip link, audit-friendly aria, minimal JS.
- **Cloudflare Pages** adapter (`output: 'static'`) deploys the static bundle to Pages; `wrangler pages dev ./dist` previews locally.

## Scripts

```bash
npm install
npm run dev      # local dev
npm run build    # astro check + build
npm run preview  # serve dist with wrangler
```
