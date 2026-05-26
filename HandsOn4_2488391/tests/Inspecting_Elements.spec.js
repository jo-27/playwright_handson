import {test,expect} from 'playwright/test';

test("GoogleSearchPage",async({page})=>{
   await page.goto("https://www.google.com");

   const logo = page.locator("//div[contains(@class,'rSk4se')]");
   await expect(logo).toBeVisible();


   var searchbox = page.locator("//textarea[@name='q']");
   await expect(searchbox).toBeVisible();

   await searchbox.fill("Playwright Automation");
  
   await searchbox.press("Enter");
});

test("Trutime Inspection", async({page})=>{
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

  const myTruetime=trutime.locator(".mdc-tab__text-label");
  await expect(myTruetime).toBeVisible();
  console.log("My truetime: ",await myTruetime.textContent());

  const currentMonth = trutime.locator(".month-input-container");
  await expect(currentMonth).toBeVisible();
  console.log("Current Month:", await currentMonth.textContent());

  const monthlyAvg = trutime.locator(".monthAvg #A2");
  await expect(monthlyAvg).toBeVisible();
  console.log("Monthly Average:", await monthlyAvg.textContent());

  const yearlyAvg = trutime.locator(".yrAvg #A3");
  await expect(yearlyAvg).toBeVisible();
  console.log("Yearly Average:", await yearlyAvg.textContent());

  const swipemonAvg=trutime.locator(".monthAvg .swipeAvg");
  await expect(swipemonAvg).toBeVisible();
  console.log("Swipe Month Average: ",await swipemonAvg.textContent());

  const swipeyrAvg=trutime.locator(".yrAvg .swipeAvg");
  await expect(swipeyrAvg).toBeVisible();
  console.log("Swipe Year Average: ",await swipeyrAvg.textContent());

  const topmonAvg=trutime.locator(".monthAvg .topUpAvg");
  await expect(topmonAvg).toBeVisible();
  console.log("TopUp Month Average: ",await topmonAvg.textContent());

  const topyrAvg=trutime.locator(".yrAvg .topUpAvg");
  await expect(topyrAvg).toBeVisible();
  console.log("TopUp Year Average: ",await topyrAvg.textContent());

  
})

