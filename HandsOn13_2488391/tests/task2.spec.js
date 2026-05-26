import {test,expect} from '@playwright/test';

test("Automate Compound Interest",async({page})=>{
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
    await expect(text).toEqual("700");
    await page.pause();

})