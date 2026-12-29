import { defineConfig, devices } from '@playwright/test';

const port = 8799;
// Production build served by the Workers runtime against a throwaway local D1.
const state = '.wrangler/e2e-state';

export default defineConfig({
  // Long journeys (every lesson, two devices) need more than the default 30 seconds.
  timeout: 90_000,
  testDir: './e2e',
  use: { baseURL: `http://127.0.0.1:${port}` },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Edge'], channel: 'msedge' } },
    { name: 'phone', use: { ...devices['Pixel 7'], channel: 'msedge' } }
  ],
  webServer: {
    command: `node e2e/serve.mjs ${port} ${state}`,
    url: `http://127.0.0.1:${port}/api/health`,
    timeout: 180_000,
    reuseExistingServer: false
  }
});
