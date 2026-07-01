import { test, expect } from '@playwright/test'

test('screenshots', async ({ page }) => {

    await page.goto("https://www.amazon.com/");
    await page.screenshot({ path: 'amazon1.png' });
    await page.waitForTimeout(5000);
})