import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import VitePWA from '@vite-pwa/astro';

export default defineConfig({
  site: 'https://sawatdi.pages.dev',
  output: 'static',
  adapter: cloudflare({ imageService: 'passthrough' }),
  trailingSlash: 'ignore',
  // Custom locale handling is implemented inside the app using explicit
  // `/en`, `/fr`, `/de` directories and our own translation helpers.
  // Astro built-in i18n middleware is disabled to avoid duplicate generated
  // locale paths caused by mixing manual routing with dynamic `[locale]` pages.
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', de: 'de' } } }),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'Sawasdee Thai Learning Companion',
        short_name: 'Sawasdee',
        description: 'A practice-first companion for learning spoken and written Thai.',
        lang: 'en',
        start_url: '/',
        display: 'standalone',
        background_color: '#fafaf9',
        theme_color: '#c81e6e',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{css,js,svg,png,woff2,ico}'],
        // The server's own code is not served to browsers: one missing file stops the install.
        globIgnores: ['_worker.js/**'],
        // The text reader is several megabytes: fetch it only when it is used.
        // Pages come from the network, so a new version shows at once; the copy is for offline.
        navigateFallback: null,
        runtimeCaching: [{
          urlPattern: ({ url }) => url.pathname === '/dictionary.json' || url.pathname === '/share-qr.svg',
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'data' }
        }, {
          urlPattern: ({ url }) => url.pathname === '/api/search' || url.pathname === '/api/offline',
          handler: 'NetworkFirst',
          options: { cacheName: 'data', networkTimeoutSeconds: 4 }
        }, {
          urlPattern: ({ url }) => url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com',
          handler: 'CacheFirst',
          options: { cacheName: 'fonts', cacheableResponse: { statuses: [0, 200] } }
        }, {
          // Pages, whether opened directly or fetched when moving between them.
          urlPattern: ({ url, sameOrigin }) => sameOrigin && !url.pathname.startsWith('/api/') && !/\.[a-z0-9]+$/i.test(url.pathname),
          handler: 'NetworkFirst',
          options: { cacheName: 'pages', networkTimeoutSeconds: 4, matchOptions: { ignoreSearch: true, ignoreVary: true } }
        }]
      }
    })
  ],
  vite: { resolve: { alias: { '@': '/src' } } }
});
