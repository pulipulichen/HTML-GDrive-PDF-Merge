/* jshint esversion: 8 */
import { test, expect } from '@playwright/test';

test('頁面載入測試', async ({ page }) => {
  test.setTimeout(180000);

  // 1. 導航到應用程式
  await page.goto('http://localhost:8080', {
    waitUntil: 'domcontentloaded',
    timeout: 120000,
  });

  // 2. 設置控制台錯誤追蹤
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  // 3. 執行操作 (可以根據 index.html 的內容增加更多測試)
  await expect(page).toHaveTitle(/Google Slides PDF 合併器/i, { timeout: 60000 });

  // 4. 斷言 - 檢查是否有主要的 UI 元素 (假設有一個標題或特定 ID)
  // await expect(page.locator('h1')).toBeVisible();

  // 5. 最終檢查
  await page.waitForLoadState('networkidle', { timeout: 120000 });
  expect(consoleErrors).toHaveLength(0);
});
