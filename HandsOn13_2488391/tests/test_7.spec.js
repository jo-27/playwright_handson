import {test,expect} from '@playwright/test';

test.describe.serial("Verify Deposit and Withdrawal functionality",()=>{
    test.beforeEach("Setup of Preconditions",async({page})=>{
        await page.goto("https://www.way2automation.com/angularjs-protractor/banking/#/login");
        await page.locator('//button[text()="Customer Login"]').click();
        await page.locator('select#userSelect').selectOption("Hermoine Granger");
        await page.locator('//button[text()="Login"]').click();
    })

    test("Test Deposit",async({page})=>{
        await page.locator('//button[@ng-click="deposit()"]').click();
        await page.locator('//input[contains(@placeholder,"amount")]').fill("1000");
        await page.locator('//button[text()="Deposit"]').click();
        await expect(page.locator('//span[@ng-show="message"]')).toHaveText("Deposit Successful");
    })

    test("Withdraw amount",async({page})=>{
      await page.locator('//button[@ng-click="withdrawl()"]').click();
      await page.getByPlaceholder("amount").fill("100");
      await page.locator('//button[text()="Withdraw"]').click();
      await expect(page.locator('//span[@ng-show="message"]')).toHaveText("Transaction successful");
    })
})
