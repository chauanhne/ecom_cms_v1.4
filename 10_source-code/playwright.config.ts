import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  // E2E against shared staging is flaky under parallelism; default to serial locally.
  workers: process.env.CI ? 4 : 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['list'],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://staging.tongdaiwifi.vn',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    // video disabled: ffmpeg binary can't be downloaded on this OS (too new).
    // Re-enable ('retain-on-failure') once `npx playwright install ffmpeg` works.
    video: 'off',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: 'chromium',
      // NOTE: This host OS is too new for Playwright's bundled browsers; use the
      // system-installed Google Chrome (same constraint vibe-test hit). Run with
      // system Chrome — no `npx playwright install` needed for chromium.
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
    // firefox / webkit disabled by default: bundled browsers can't be downloaded
    // on this OS. Re-enable once `npx playwright install firefox webkit` works.
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
