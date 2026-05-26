import {test,expect} from 'playwright/test';

test("Google Search",async({page})=>{
  await page.goto("https://www.bing.com");
  const logo= await page.getByRole("img",{name:"Microsoft Logo Image"});
  await expect(logo).toBeVisible();
  console.log("Logo Visible? : ",await logo.isVisible());
  const searchbox= await page.getByRole('combobox', { name: 'Search' });
  await searchbox.fill("Cognizant");
  const startTime=Date.now();
  await page.keyboard.press("Enter");

  await page.waitForLoadState("networkidle");
  const search_results = await page.locator("//li[@class='b_algo']");
  const search_count = await search_results.count();
  console.log("Total Search results: ",search_count);
  const endtime=Date.now();
  const transaction=endtime-startTime;
  console.log("Transaction:",transaction);
  await page.close();
})

test("Retrieve TruTime", async ({ page }) => {
  await page.goto("https://onecognizant.cognizant.com/Home");

  await page.waitForLoadState("networkidle");

  const searchBox = page.locator("input.search1CLandingPage");
  await searchBox.fill("TruTime");

  const launch = page.getByRole("button", { name: "Launch Now" });

  await Promise.all([
    page.waitForSelector("#appFrame"),  
    launch.click()
  ]);

  const trutime = page.frameLocator("#appFrame");

  await trutime.locator(".datepicker-image").waitFor({ state: "visible" });


  const monthlyAvg = trutime.locator(".monthAvg #A2");
  await expect(monthlyAvg).toBeVisible();
  console.log("Monthly Average:", await monthlyAvg.textContent());

  const yearlyAvg = trutime.locator(".yrAvg #A3");
  await expect(yearlyAvg).toBeVisible();
  console.log("Yearly Average:", await yearlyAvg.textContent());

  const currentMonth = trutime.locator(".month-input-container");
  await expect(currentMonth).toBeVisible();
  console.log("Current Month:", await currentMonth.textContent());
});
