import {test,expect} from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

test('Import from env files',async({page})=>{
    const username=process.env.NAME;
    const password=process.env.PASSWORD;

    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.fill("input#username",username);
    console.log(username);

    await page.fill("input#password",password);
    console.log(password);

    await page.locator("button#submit").click();
    const text=page.locator('//strong[contains(text(),"Congratulations student. You successfully logged in!")]');

    await expect(text).toContainText('Congratulations student. You successfully logged in!');
       
})