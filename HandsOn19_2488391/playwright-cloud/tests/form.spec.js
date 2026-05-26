require('dotenv').config();
const { chromium } = require('playwright');
const caps = require('../playwright.config');
(async () => {
  
if (!process.env.BROWSERSTACK_USERNAME || !process.env.BROWSERSTACK_ACCESS_KEY) {
    throw new Error('BrowserStack credentials are missing');
  }
  const wsEndpoint = `wss://cdp.browserstack.com/playwright?caps=${encodeURIComponent(
    JSON.stringify({
      ...caps,
      'browserstack.username': process.env.BROWSERSTACK_USERNAME,
      'browserstack.accessKey': process.env.BROWSERSTACK_ACCESS_KEY
    })
  )}`;
  const browser = await chromium.connect(wsEndpoint);
  const page = await browser.newPage()
  await page.goto('https://formy-project.herokuapp.com/form');
  await page.fill('#first-name', 'John');
  await page.fill('#last-name', 'Doe');
  await page.fill('#job-title', 'Automation Tester');
  await page.locator('#radio-button-1').click();
  await page.locator('#checkbox-1').check();
  await page.getByLabel('Years of experience:').click();
  await page.selectOption('#select-menu', '2');
  await page.getByRole('textbox', { name: 'mm/dd/yyyy' }).click();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Submit' }).click();
  const successText = await page.getByText('The form was successfully').textContent();
  if (!successText.includes('The form was successfully submitted!')) {
    throw new Error('Form submission failed');
  }
  console.log('Form submitted successfully on cloud');
})();