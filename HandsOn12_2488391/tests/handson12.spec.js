import {test,expect} from '@playwright/test';

test("1. Website Login Successfull",async({page})=>{
  await page.goto("https://www.saucedemo.com/v1/");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator('#login-button').click();
})

test("2. Website Login Failure",async({page})=>{
  await page.goto("https://www.saucedemo.com/v1/");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("sfjbcyg");
  await page.locator('#login-button').click();
})

test("3. File Upload Process",async({page})=>{
  await page.goto("https://opensource-demo.orangehrmlive.com/");
  await page.locator('//input[@name="username"]').fill("Admin");
  await page.locator('//input[@name="password"]').fill("admin123");
  await page.locator('//button[@type="submit"]').click();
  await page.locator('//a[contains(@href,"viewPim")]').click();
  await page.locator('//span[contains(text(),"Configuration")]').click();
  await page.locator('//a[contains(text(),"Data Import")]').click();
  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles('tests/fixtures/handson.pdf');
  await expect(page.locator('.oxd-file-input-div')).toContainText('handson.pdf');
})

test("4. File Download Process",async({page})=>{
  await page.goto("https://demo.automationtesting.in/FileDownload.html");
  await page.locator("textarea#textbox").click();
  await page.locator("textarea#textbox").fill("Playwright Automation Testing");
  await page.keyboard.press("Enter");
  await page.getByRole("button",{name:"Generate File"}).first().click();
  const download=await Promise.all([
    page.waitForEvent("download"),
    page.locator("#link-to-download").click(),
  ])
  const path = download[0].path();
  console.log("Downloaded file path: ",path);
  const fileName="Downloaded File";
  await download[0].saveAs(fileName);
})

test("5. Handling Windows Alerts",async({page})=>{
  await page.goto("https://demoqa.com/alerts");
  page.once("dialog",async(alert)=>{
    console.log(alert.message());
    await alert.accept();
  })
  await page.locator("#alertButton").click();
  page.once("dialog",async(alert)=>{
    console.log(alert.message());
    await alert.dismiss();
  })
  await page.locator("#confirmButton").click();
  const result = await page.locator("#confirmResult").textContent();
  console.log("Confirmation result matches: ",result==="You selected Cancel");
  page.once("dialog",async(alert)=>{
    await alert.accept("Chayan");
  })
  await page.locator("#promtButton").click();
  const result1=await page.locator("#promptResult").textContent();
  console.log("Confirmation Prompt message: ",result1==="You entered Chayan");
})

test("6. Automate with Headless Browser",async({page})=>{
  await page.goto("https://www.calculator.net/bmi-calculator.html");
  await page.locator("#cage").fill("30");
  await page.locator("#cheightmeter").fill("170");
  await page.locator("#ckg").fill("60");
  await page.locator("//input[@type='submit']").click();
  const bmi=await page.locator('//div[@class="bigtext"]');
  await expect(bmi).toContainText("20.8");
})

test("7.Process of finding Broken Links in a WebPage",async({page})=>{
  await page.goto("https://demoqa.com/links");
  const links=await page.locator('//div[@id="linkWrapper"]/p/a').all();
  console.log("Total Links: ",await links.length);
  const brokenLinks=[];
  
  for (const link of links) {
    const url = await link.getAttribute("href");

    if (!url) continue;

    try {
      const response = await page.request.get(url);
      const status = response.status();

      if (status >= 400) {
        brokenLinks.push(`${url} ---> ${status}`);
      }
    } catch (error) {
      brokenLinks.push(`${url} ---> Request Failed`);
    }
  }

  console.log("Broken Links:");
  brokenLinks.forEach(link => console.log(link));
  console.log(`Total Broken Links: ${brokenLinks.length}`);

})

test("8. Automating Handling of Dynamic Elements ",async({page})=>{
  await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
  await page.locator('//input[@name="btnchkavail7f0d442d"]').click();
  const answer=await page.locator(".msgAlrt").textContent();
  console.log("Printed Error Message: ",answer);
})