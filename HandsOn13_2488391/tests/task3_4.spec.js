import {test,expect} from '@playwright/test';

test("Verifying Title of the Website ",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page).toHaveTitle("OrangeHRM");
})

test("Verify Earned Interest and Total Value",async({page})=>{
    await page.goto("https://cleartax.in/s/compound-interest-calculator",{
        waitUntil:"domcontentloaded",
    });

    const popup = page.locator("#popup_close");
    
    await page.locator("#compoundFrequency").selectOption("yearly");
    await page.locator("#principleAmount").fill("7000");
    await page.locator("#annualrate").fill("10");
    await page.locator('//div[@class=" mb-4"]/div/input[1]').fill("1");

    try {
    await popup.waitFor({ state: 'visible', timeout: 8000 });
    await popup.click();
    }
    catch {
       console.log("Login popup did not appear");
    }

    const text= await page.locator('//div[text()="Interest Earned"]//following::div/span[2]').first().textContent();
    console.log(text);
    await expect.soft(text).toEqual("700");

    const text2=await page.locator('//div[text()="Total Value"]//following::div/span[2]').first().textContent();
    console.log(text2);
    await expect.soft(text2).toEqual("7,700");
    await page.pause();
})

