import { test, expect, chromium } from '@playwright/test';

let browser;
let context;
let page;

test.beforeAll(async () => {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();

  await page.goto("https://www.saucedemo.com/v1/index.html");
  await page.setViewportSize({ width: 1280, height: 800 });
});

test.beforeEach(async () => {
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");
});

test.only("test method", async () => {

  await page.locator(".inventory_item").nth(0)
    .getByText("ADD TO CART").click();
  await page.locator(".inventory_item").nth(1)
    .getByText("ADD TO CART").click();

  await page.click(".shopping_cart_link");
  await page.click("#checkout");

  await page.fill('#first-name', 'Chayan');
  await page.fill('#last-name', 'Roy');
  await page.fill('#postal-code', '128799');
  await page.click('.cart_button'); // Continue

  await page.evaluate(() =>
    window.scrollTo(0, document.body.scrollHeight)
  );

  await page.click('#finish');

  await expect(page.locator(".complete-header"))
    .toHaveText("Thank you for your order!");
});

test.afterEach(async () => {
  await page.click(".bm-burger-button");
  await page.click("#logout_sidebar_link");
});

test.afterAll(async () => {
  await browser.close();
});