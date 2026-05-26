// import {expect, test} from '@playwright/test';

// test("1. Switch between pages",async({browser})=>{
//   const context = await browser.newContext();
//   const page=await context.newPage();
//   await page.goto("https://demoqa.com/forms");
//   await page.reload();
//   console.log("Current URL: ",await page.url());
//   const pageSource=await page.content();
//   console.log("Page Source: ",await pageSource);
//   console.log("Page Title: ",await page.title());
//   await page.goto("https://demoqa.com/text-box");
//   await page.goBack();
//   console.log("Went to previous page");
//   await page.goForward();
//   console.log("Went to Forward page");
//   const context2=await browser.newContext();
//   const page1=await context2.newPage();
//   await page1.goto("https://demoqa.com/form");
//   await context2.close();
//   console.log("Second browser context closed");
//   await browser.close();
//   console.log("All browsers terminated")

// })

// test("2. Enter TextBox values",async({browser,page})=>{
//   await page.goto("https://demoqa.com/text-box");
//   const fullName=await page.locator("#userName");
//   await fullName.fill("AbiAyshwariya S");
//   const email=await page.locator("#userEmail");
//   await email.fill("email@gmail.com");
//   console.log(await fullName.inputValue());
//   const submit=await page.locator("#submit").click();
//   await browser.close();
// })

// test("3. Select the checkboxes",async({page})=>{
//   await page.goto("https://demoqa.com/checkbox");
//   await page.locator(".rc-tree-switcher").click();
//   await page.locator("//div[contains(@class,'rc-tree-list-holder-inner')]//div[2]/span[contains(@class,'rc-tree-switcher')]").first().click();
//   const commands= page.getByRole("checkbox",{name:"Commands"});
//   const result=await commands.isChecked();
//   if(result){
//     console.log("Commands Already selected");
//   }
//   else{
//     await commands.check();
//   }
//   await page.locator("//div[contains(@class,'rc-tree-list-holder-inner')]//div[5]//span[contains(@class,'rc-tree-switcher')]").click();
//   await page.locator("//div[contains(@class,'rc-tree-list-holder-inner')]//div[7]//span[contains(@class,'rc-tree-switcher')]").click();
//   const classified=page.getByRole("checkbox",{name:"Classified"});
//   console.log("Classifies Checked: ",await classified.isChecked());
//   await classified.check();
//   await commands.uncheck();
//   await page.locator("//div[contains(@class,'rc-tree-list-holder-inner')]//div[12]//span[contains(@class,'rc-tree-switcher')]").click();
//   await expect(page.getByRole("checkbox",{name:"Excel File.doc"})).toBeEnabled();
//   console.log("Excel File Checked: ",await classified.isEnabled());
//   const excel = await page.getByRole("checkbox",{name:"Excel File.doc"});
//   await excel.check();
//   await page.getByRole("checkbox",{name:"Notes"}).click();
// })

// test("4. Radio Button ",async({page})=>{
//   await page.goto("https://demoqa.com/radio-button");
//   const no=page.getByLabel("No");
//   console.log("Not Enabled: ",await no.isEnabled());
//   console.log("Not Displayed: ",await no.isVisible());
//   const yes=page.getByRole('radio', { name: 'Yes' });
//   const result=await yes.isChecked();
//   if(result){
//     console.log("Yes is Checked");
//   }
//   else{
//     await yes.check();
//   }
//   await expect(yes).toBeChecked();
// })

// test("5. Selecting attribute and Style Sheets",async({page})=>{
//   await page.goto("https://demoqa.com/automation-practice-form");
//   const cssvalue = await Element.evaluate(el=>{
//     window.getComputedStyle(el).backgroundColor();
//   })
// })

const { test, expect } = require('@playwright/test');
 
test('navigation', async ({ page, context }) => {
  await page.goto('https://demoqa.com/forms');
  await page.reload();
  console.log('URL:', page.url());
  console.log('Title:', await page.title());
  console.log('Page Source:', await page.content());
  await page.goto('https://demoqa.com/text-box');
  await page.goBack();
  await page.goForward();
  const page2 = await context.newPage();
  await page2.goto('https://demoqa.com/forms');
  await page2.close();
});
 
test('Textbox', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');
  await page.locator('#userName').fill('joan');
  await page.locator('#userEmail').fill('joan@test.com');
  console.log('Full Name:', await page.locator('#userName').inputValue());
  await page.locator('#submit').click();
});
 
test('Checkbox', async ({ page }) => {
  await page.goto('https://demoqa.com/checkbox');
  await page.locator('.rc-tree-switcher').click();
  await page.locator('div:nth-child(2) > .rc-tree-switcher').click();
  await page.locator('div:nth-child(6) > .rc-tree-switcher').click();
  await expect(page.getByRole('checkbox', { name: 'Select Commands' })).toBeVisible();
  await page.getByRole('checkbox', { name: 'Select Commands' }).check();
  await expect(page.getByRole('checkbox', { name: 'Select Excel File.doc' })).toBeEnabled();
  await page.getByRole('checkbox', { name: 'Select Excel File.doc' }).check();
  await page.getByRole('checkbox', { name: 'Select Notes' }).check();
});
 
test('Radio', async ({ page }) => {
  await page.goto('https://demoqa.com/radio-button');
  const yes = page.getByLabel('Yes');
  const no = page.getByLabel('No');
  await expect(no).toBeDisabled();
  await expect(no).toBeVisible();
  if (!(await yes.isChecked())) await yes.check();
  await expect(yes).toBeChecked();
});
 
test('tag,attribute,CSS', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  const submit = page.locator('#submit');
  console.log('Tag:', await submit.evaluate(e => e.tagName));
  console.log('Class:', await submit.getAttribute('class'));
  console.log('BG Color:', await submit.evaluate(e => getComputedStyle(e).backgroundColor));
});
 
test('Location', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  const addr = page.locator('#currentAddress');
  console.log('Box:', await addr.boundingBox());
});
 
test('List of elements', async ({ page }) => {
  await page.goto('https://demoqa.com/selectable');
  const items = page.locator('#verticalListContainer li');
  const count = await items.count();
  for (let i = 0; i < count; i++) {
    console.log(await items.nth(i).textContent());
  }
});
 
test('Single select dropdown', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    const stateDropdown = page.locator('#state');
    const cityDropdown = page.locator('#city');
    await expect(stateDropdown).toBeEnabled();
    await expect(cityDropdown).toBeEnabled();
    await stateDropdown.click();
    await page.getByText('NCR', { exact: true }).click();
    await cityDropdown.click();
    await page.getByText('Delhi', { exact: true }).click();
});
 
test('Multi select dropdown', async ({ page }) => {
    await page.goto('https://demoqa.com/select-menu');
    const standardMultiSelect = page.locator('#cars');
    const isMulti = await standardMultiSelect.evaluate(el => el.multiple);
    expect(isMulti).toBeTruthy();
    await standardMultiSelect.selectOption(['opel', 'volvo', 'audi']);
    const multiSelectDropdown = page.locator('div').filter({ hasText: /^Select\.\.\.$/ }).nth(1);
    await multiSelectDropdown.click();
    await page.locator('#react-select-4-option-3').click();
    await page.locator('#react-select-4-option-1').click();
    await page.locator('#react-select-4-option-2').click();
});
 
 
test('Dropdown', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.locator('div').filter({ hasText: /^Select State$/ }).nth(3).click('NCR');
  await page.locator('div').filter({ hasText: /^Select City$/ }).first().click('Delhi');
});
 
test('JS actions', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.evaluate(() => location.reload());
  await page.evaluate(() => {document.querySelector('#currentAddress').value = 'Chennai';});
  await page.evaluate(() => alert('Alert Testing'));
  await page.on('dialog', d => d.accept());
  console.log(await page.evaluate(() => document.body.innerText));
  console.log(await page.evaluate(() => document.title));
  await page.evaluate(() => window.scrollBy(0, 500));
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('#submit').scrollIntoViewIfNeeded();
  await page.evaluate(() => document.querySelector('#submit').click());
});
 
 
test('circle in canvas', async ({ page }) => {
    await page.goto('file:///C:/Users/2487274/OneDrive - Cognizant/Documents/PLAYWRIGHT_HANDSON/html/circle.html');
    await page.evaluate(() => {
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.arc(150, 150, 50, 0, Math.PI * 2);
    ctx.stroke();
  });
});
 
 
test('red square', async ({ page }) => {
    await page.goto('file:///C:/Users/2487274/OneDrive - Cognizant/Documents/PLAYWRIGHT_HANDSON/html/square.html');
    await page.evaluate(() => {
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'red';
    ctx.fillRect(50, 50, 100, 100);
  });
});
 
 
 
test('Canvas', async ({ page }) => {
  await page.goto('https://sketchtoy.com/');
  const canvas = page.locator('canvas');
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + 20, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + 200, box.y + 200);
  await page.mouse.up();
});
 