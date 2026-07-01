import { test, expect } from '@playwright/test'
import path from 'path'

test('File Upload', async ({ page }) => {

    await page.goto("https://cgi-lib.berkeley.edu/ex/fup.html");
    const filepath = path.join(__dirname, 'Upload' ,  'GitHub process until saving files from source to GitHub.txt');
    await page.setInputFiles("//input[@name='upfile']", filepath);
    await page.waitForTimeout(5000);
})