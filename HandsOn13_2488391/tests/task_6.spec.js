import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Tests', () => {

  test('Login test @login @Integration', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/dashboard/);
  });

  test('Logout test @logout @Integration', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');

    await page.click('.oxd-userdropdown-tab');
    await page.click('text=Logout');

    await expect(page).toHaveURL(/login/);
  });

});