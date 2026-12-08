import { defineConfig, devices } from '@playwright/test';

const CI = Boolean(process.env['CI']);

/**
 * One happy-path scenario against the real app and the mock API. The API keeps its data
 * in memory, so every CI run starts from the clean seed.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  workers: 1,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4200',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: [
    {
      command: 'npm run start:api',
      url: 'http://localhost:3001/api/me',
      reuseExistingServer: !CI,
      // /api/me answers 401 without a token; Playwright counts 401 as "up".
      timeout: 30_000,
    },
    {
      command: 'npm start -- --port 4200',
      url: 'http://localhost:4200',
      reuseExistingServer: !CI,
      timeout: 120_000,
    },
  ],
});
