/* jshint esversion: 8 */
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  outputDir: 'playwright-report-videos',
  reporter: [['html', { open: 'never', outputFolder: 'playwright-report' }]],
  timeout: 180000,
  expect: {
    timeout: 60000,
  },
  use: {
    actionTimeout: 60000,
    navigationTimeout: 120000,
    // video: 'retain-on-failure',
    video: 'on',
  },
});
