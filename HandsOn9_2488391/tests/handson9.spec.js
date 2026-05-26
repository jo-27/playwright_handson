import {test,expect} from '@playwright/test';

test("GlobusQA",async({page})=>{
  await page.goto("https://www.globalsqa.com/demo-   site/frames-and-windows/#iFrame");
  await page.getByRole("link",{name:"Free Ebooks"}).click();
  const books= await page.locator(".wp-block-list li a");
  const count=await books.count();
  for(let i=0;i<count;i++){
    console.log(await books.nth(i).textContent());
  }
  await page.goBack();
  const frame=page.frameLocator("globalSqa");
  await page.locator("//span[text()='Home']").first().click();
})

test("Cheatsheet Navigation",async({page,context})=>{
  await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
  const frame=await page.frameLocator("//iframe[@name='globalSqa']");
  await frame.locator("#mobile_menu_toggler").click();
  await frame.getByRole('link', { name: 'CheatSheets' }).click();
  const [newPage]=await Promise.all([
    context.waitForEvent('page'),
    frame.getByRole('link',{name:"SQL Cheat Sheet"}).click()
  ]);
  const paragraph=await newPage.getByText('SQL is a language which is').textContent();
  console.log(paragraph);
  
})

test("Verify button color",async({page})=>{
  await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/");
  const button=await page.getByRole("link",{name:"Click Here"});
  const cssvalue=await button.evaluate(el=>
    window.getComputedStyle(el).backgroundColor
  )
  console.log(cssvalue);
  await page.getByRole("link",{name:"Click Here"}).hover();
  const hovercolor=await button.evaluate(el=>
    window.getComputedStyle(el).backgroundColor
  )
  console.log(hovercolor);
})

test("Search Hotels",async({page})=>{
  await page.goto("https://www.easemytrip.com/");
  await page.getByRole("link",{name:"Hotels"}).first().click();
  const search=await page.locator(".selectHtlCity");
  await search.click();
  const searchInput=await page.locator(".selectHtlCity input#txtCity");
  await searchInput.click();
  await searchInput.fill("Pune");
  await page.locator("div#htl_dates").first().click();
  await page.getByRole("link",{name:"8"}).first().click();
  await page.getByRole("link",{name:"10"}).first().click();
  await page.locator(".down_arw_htl").first().click();
  await expect(page.locator("#divroom1")).toBeVisible();
  await page.locator("#Adults_room_1_1_plus").click();
  await page.getByRole("link",{name:"Done"}).click();
  await page.locator("#btnSearch").click();
  const firstHotel=await page.locator('.htl_name').first();
      console.log(await firstHotel.textContent());
      const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      await firstHotel.click()
      ]);
      const rows=await newPage.locator('.amenity-list').locator('li');
      for(let i=0;i<await rows.count();i++){
            console.log(await rows.nth(i).textContent());
      }  
})

