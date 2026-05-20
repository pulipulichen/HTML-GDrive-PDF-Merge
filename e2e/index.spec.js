/* jshint esversion: 8 */
import { test, expect } from '@playwright/test';

const assertLocalizedHeader = async (page, lang) => {
  if (lang === 'zh-TW') {
    await expect(page).toHaveTitle(/Google Slides PDF 合併器/i, { timeout: 60000 });
    await expect(page.locator('h1')).toHaveText(/Google Slides PDF 合併器/i);
    return;
  }

  await expect(page).toHaveTitle(/Google Slides PDF Merger/i, { timeout: 60000 });
  await expect(page.locator('h1')).toHaveText(/Google Slides PDF Merger/i);
};

test('page loads with localized UI', async ({ page }) => {
  test.setTimeout(180000);

  // Ensure language persistence does not affect this scenario.
  await page.addInitScript(() => {
    localStorage.removeItem('pdfMerger_language');
  });

  // Capture browser console errors from initial load.
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  // Navigate to the app.
  await page.goto('http://localhost:8080', {
    waitUntil: 'domcontentloaded',
    timeout: 120000,
  });

  // Validate language picker and localized title/header.
  const languageSelect = page.locator('#language-select');
  await expect(languageSelect).toBeVisible();

  const htmlLang = await page.locator('html').getAttribute('lang');
  expect(['en', 'zh-TW']).toContain(htmlLang);
  await expect(languageSelect).toHaveValue(htmlLang);
  await assertLocalizedHeader(page, htmlLang);

  // Final checks.
  await page.waitForLoadState('networkidle', { timeout: 120000 });
  expect(consoleErrors).toHaveLength(0);
});

test('manual language selection persists after reload', async ({ page }) => {
  test.setTimeout(180000);

  await page.addInitScript(() => {
    localStorage.removeItem('pdfMerger_language');
  });

  await page.goto('http://localhost:8080', {
    waitUntil: 'domcontentloaded',
    timeout: 120000,
  });

  const languageSelect = page.locator('#language-select');
  await languageSelect.selectOption('zh-TW');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW');
  await assertLocalizedHeader(page, 'zh-TW');

  const savedLangAfterSwitch = await page.evaluate(() => localStorage.getItem('pdfMerger_language'));
  expect(savedLangAfterSwitch).toBe('zh-TW');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(languageSelect).toHaveValue('zh-TW');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW');
  await assertLocalizedHeader(page, 'zh-TW');
});
