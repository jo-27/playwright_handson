const { test, expect } = require('@playwright/test');

test.describe('BMI Calculator Tests', () => {

  test('BMI Test - Wrong Expected Value', async ({ page }) => {
    await page.goto('https://www.calculator.net/bmi-calculator.html');

    await page.fill('#cage', '70');
    await page.fill('#cheightmeter', '170');
    await page.fill('#ckg', '60');

    await page.click('//input[@value="Calculate"]');

    const bmi = await page.locator('.bigtext').textContent();

    await expect(bmi).toContain('20.8');
  });

  test('BMI Test - Correct Value', async ({ page }) => {
    await page.goto('https://www.calculator.net/bmi-calculator.html');

    await page.fill('#cage', '10');
    await page.fill('#cheightmeter', '90');
    await page.fill('#ckg', '60');

    await page.click('//input[@value="Calculate"]');

    const bmi = await page.locator('.bigtext').textContent();

    await expect(bmi).toContain('74.1');
  });

});