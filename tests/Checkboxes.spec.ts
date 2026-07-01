import { test, expect } from '@playwright/test'

test('Checkboxes', async ({ page }) => {
    await page.goto("https://www.tutorialspoint.com/selenium/practice/check-box.php");
    await page.locator('span').first().click();
    await expect(page.locator("#c_bs_1")).not.toBeChecked();
    await expect(page.locator("#c_bf_1")).not.toBeChecked();
    await expect(page.locator("#c_bf_2")).not.toBeChecked();

    await page.locator("#c_bs_1").check();
    await expect(page.locator("#c_bf_1")).toBeChecked();
    await expect(page.locator("#c_bf_2")).toBeChecked();

    await page.locator("#c_bf_1").uncheck();
    await expect(page.locator("#c_bs_1")).not.toBeChecked();


})