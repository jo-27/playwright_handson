import {test,expect} from '@playwright/test';

test.describe("BMI Calculator Tests",()=>{

    test('P1 @p1 Verify BMI For Case1',async({page})=>{
        await page.goto("https://www.calculator.net/bmi-calculator.html");
        await page.locator("#cage").fill("30");
        await page.locator("#cheightmeter").fill("170");
        await page.locator("#ckg").fill("60");
        await page.locator('//input[@type="submit"]').click();
        const result=await page.locator("div.bigtext").textContent();
        await expect(result).toContain("20.8");
    })


    test('P2 @p2 Verify BMI for Case2',async({page})=>{
        await page.goto("https://www.calculator.net/bmi-calculator.html");
        await page.locator("#cage").fill("10");
        await page.locator("#cheightmeter").fill("90");
        await page.locator("#ckg").fill("60");
        await page.locator('//input[@type="submit"]').click();
        const result=await page.locator("div.bigtext").textContent();
        await expect(result).toContain("74.1");
    })

    test('P3 @p3 Verify BMI for Case2',async({page})=>{
        await page.goto("https://www.calculator.net/bmi-calculator.html");
        await page.locator("#cage").fill("10");
        await page.locator("#cheightmeter").fill("90");
        await page.locator("#ckg").fill("60");
        await page.locator('//input[@type="submit"]').click();
        const result=await page.locator("div.bigtext").textContent();
        await expect(result).toContain("24.2");
    })

})

