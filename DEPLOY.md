# Deploying Sawatdi to Cloudflare Pages

## Option A — Git-connected (automatic, recommended)

1. Push this repo to https://github.com/artteabcn/Sawatdi.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Pick the `Sawatdi` repo, branch `main`.
4. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: `NODE_VERSION = 20`
5. Save & Deploy. Every push to `main` rebuilds and deploys automatically.

## Option B — Direct upload via Wrangler CLI

```bash
npm install
npm run build            # outputs dist/
npx wrangler pages deploy dist --project-name=sawatdi
```

On first run you will be asked to log in and create the project. The deploy URL
is printed at the end (e.g. https://sawatdi.pages.dev).

## Custom domain

Cloudflare Dashboard → your Pages project → Custom domains → Set up a CNAME.
Update `site` in `astro.config.mjs` and `Sitemap:` in `public/robots.txt` to your domain.

