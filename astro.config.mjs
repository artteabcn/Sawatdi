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
        theme_color: '#12833f',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{css,js,svg,png,woff2,ico}'],
        // The text reader is several megabytes: fetch it only when it is used.
        globIgnores: ['ocr/**'],
        // Pages come from the network, so a new version shows at once; the copy is for offline.
        navigateFallback: null,
        runtimeCaching: [{
          urlPattern: ({ url }) => url.pathname === '/dictionary.json',
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'dictionary' }
        }, {
          urlPattern: ({ request, url }) => request.mode === 'navigate' && !url.pathname.startsWith('/api/'),
          handler: 'NetworkFirst',
          options: { cacheName: 'pages', expiration: { maxEntries: 60 } }
        }]
      }
    })
  ],
  vite: { resolve: { alias: { '@': '/src' } } }
});
