import { PlaywrightTestConfig, devices } from '@playwright/test';

const config: PlaywrightTestConfig = {
  testDir: './tests',
  timeout: 30 * 1000,
  expect: { timeout: 5000 },
  fullyParallel: true,
  use: {
    headless: true,
    actionTimeout: 0,
    baseURL: 'https://practicetestautomation.com',
    // always record video so it can be attached to Allure
    video: 'on',
    // only capture screenshots on failure
    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ],
  // include Allure reporter (allure-playwright) which emits results into `allure-results`
  // NOTE: removed Playwright 'html' reporter to avoid it auto-serving HTML report
  reporter: [['list'], ['allure-playwright']]
};

export default config;
