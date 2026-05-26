import {test,expect} from '@playwright/test';

test("1. First and Last Flight Details",async({page})=>{
  await page.goto("https://www.easemytrip.com/");
  await page.locator("li.flights").click();
  const fromSector=await page.locator("input#FromSector_show");
  await fromSector.click();
  const fromSearch=await page.locator("input#a_FromSector_show");
  await fromSearch.pressSequentially("Coimbatore");
  await page.locator("//ul/li[contains(@onclick,'Coimbatore')]").click();
  const toSearch=await page.locator("input#a_Editbox13_show");
  await toSearch.pressSequentially("Chennai");
  await page.locator("//ul/li[contains(@onclick,'Chennai')]").click();
  await page.getByText("10").first().click();
  await page.locator("#divRtnCal").click();
  await page.getByText("15").first().click();
  await page.locator("#divSearchFlight").click();
  await page.waitForLoadState("networkidle");
  console.log(await page.locator(".nw_listing_bx_tp").first().textContent());
  await page.getByText('Senior Citizens').click();
  await page.locator("#btnSrch").click();
  console.log(await page.locator(".nw_listing_bx_tp").last().textContent());
})

test("2. First and 10th available Hotels",async({page})=>{
  await page.goto("https://www.easemytrip.com/");
  await page.locator("li.hotels").click();
  await page.locator(".htl_location").first().click();
  const searchBox=await page.locator("input#txtCity");
  await searchBox.click();
  await searchBox.pressSequentially("Pune");
  await page.locator("//div[@class='w_85 dest_namect']/div[contains(text(),'Pune Airport')]").click();
  await page.locator("div#htl_dates").click();
  await page.locator("//td/a[text()='13']").first().click();
  await page.locator("//td/a[text()='15']").first().click();
  await page.locator("div.roomGuests .htl_guests").click();
  await page.locator("#Adults_room_1_1_plus").click();
  await page.locator("#Children_room_1_1_plus").click();
  await page.locator("#exithotelroom").first().click();
  await page.locator("#btnSearch").click();
  await page.waitForLoadState("networkidle"); 
  const firstHotel=page.locator(".lst-dta").first();
  console.log(await firstHotel.textContent());
  await page.locator("div.drp-bx").click();
  await page.locator("//ul/li/label[contains(@for,'lth')]").click();
  await page.waitForLoadState("domcontentloaded");
  const lastHotel=page.locator(".lst-dta").nth(10);
  console.log(await lastHotel.textContent());
});

test("3. Flight+Hotel Manipulation",async({page})=>{
  await page.goto("https://www.easemytrip.com/");
  await page.locator("li.flights").click();
  const fromSector=await page.locator("input#FromSector_show");
  await fromSector.click();
  const fromSearch=await page.locator("input#a_FromSector_show");
  await fromSearch.pressSequentially("Coimbatore");
  await page.locator("//ul/li[contains(@onclick,'Coimbatore')]").click();
  const toSearch=await page.locator("input#a_Editbox13_show");
  await toSearch.pressSequentially("Chennai");
  await page.locator("//ul/li[contains(@onclick,'Chennai')]").click();
  await page.getByText("10").first().click();
  await page.locator("#divRtnCal").click();
  await page.getByText("15").first().click();
  await page.locator("#divSearchFlight").click();
  await page.waitForLoadState("networkidle");
  console.log(await page.locator(".nw_listing_bx_tp").first().textContent());
  await page.getByText('Senior Citizens').click();
  await page.locator("#btnSrch").click();
  console.log(await page.locator(".nw_listing_bx_tp").last().textContent());
  await page.goto("https://www.easemytrip.com/");
  await page.locator("li.hotels").click();
  await page.locator(".htl_location").first().click();
  const searchBox=await page.locator("input#txtCity");
  await searchBox.click();
  await searchBox.pressSequentially("Pune");
  await page.locator("//div[@class='w_85 dest_namect']/div[contains(text(),'Pune Airport')]").click();
  await page.locator("div#htl_dates").click();
  await page.locator("//td/a[text()='13']").first().click();
  await page.locator("//td/a[text()='15']").first().click();
  await page.locator("div.roomGuests .htl_guests").click();
  await page.locator("#Adults_room_1_1_plus").click();
  await page.locator("#Children_room_1_1_plus").click();
  await page.locator("#exithotelroom").first().click();
  await page.locator("#btnSearch").click();
  await page.waitForLoadState("networkidle"); 
  const firstHotel=page.locator(".lst-dta").first();
  console.log(await firstHotel.textContent());
  await page.locator("div.drp-bx").click();
  await page.locator("//ul/li/label[contains(@for,'lth')]").click();
  await page.waitForLoadState("domcontentloaded");
  await page.waitForTimeout(10000);
  const lastHotel=page.locator(".lst-dta").nth(10);
  console.log(await lastHotel.textContent());
})

test("4.Search train and print details",async({page})=>{
  await page.goto("https://www.easemytrip.com/");
  await page.locator(".trainmenuico").click();
  const from=await page.locator("input#txtfromcity");
  await from.click();
  await from.pressSequentially("Coimbatore");
  await from.press("Enter");
  const to=await page.locator("input#txtdesticity");
  await to.click();
  await to.pressSequentially("Chennai");
  await to.press("Enter");
  await page.getByLabel("Departure Date").click();
  await page.getByRole('link', { name: '8' }).first().click();
  await page.locator("#SearchAll").click();
  const firstTrain=await page.locator(".trlist").first();
  console.log(firstTrain.textContent());
  await page.locator(".tr-view").first().click();
  console.log("Clicked View Route");
  const rows=await page.locator('//table[contains(@class,"if-table-statn")]/tbody/tr');
  var table=[];
  for(let i=0;i<await rows.count();i++){
    var rowapp=[]
    let cells=rows.nth(i).locator('td');
    for(let i=0;i<await cells.count();i++){
      rowapp.push(await cells.nth(i).textContent());
    }
    table.push(rowapp);
  }
  console.log(table);
})

test("5. Search and Sort",async({page})=>{
  await page.goto("https://www.easemytrip.com/");
  await page.locator(".trainmenuico").click();
  const from=await page.locator("input#txtfromcity");
  await from.click();
  await from.pressSequentially("Coimbatore");
  await from.press("Enter");
  const to=await page.locator("input#txtdesticity");
  await to.click();
  await to.pressSequentially("Chennai");
  await to.press("Enter");
  await page.getByLabel("Departure Date").click();
  await page.locator("//a[text()=10]").first().click();
  await page.locator("#SearchAll").click();

  await page.locator('li#a').click();
  const first=await page.locator('div.trlist').first();
  console.log(await first.innerText());

  await page.locator("li#b").click();
  const second=await page.locator("div.trlist").first();
  console.log(await second.textContent());

  await page.locator("li#c").click();
  const third=await page.locator("div.trlist").first();
  console.log(await third.textContent());

  await page.locator("li#d").click();
  const fourth=await page.locator("div.trlist").first();
  console.log(await fourth.textContent());

})

test.only("6. Search Trains and Print Quota Details",async({page})=>{
  await page.goto("https://www.easemytrip.com/");
  await page.locator(".trainmenuico").click();
  const from=await page.locator("input#txtfromcity");
  await from.click();
  await from.pressSequentially("Coimbatore");
  await from.press("Enter");
  const to=await page.locator("input#txtdesticity");
  await to.click();
  await to.pressSequentially("Chennai");
  await to.press("Enter");
  await page.getByLabel("Departure Date").click();
  await page.locator("//a[text()=10]").first().click();
  await page.locator("#SearchAll").click();
  await page.locator("//select[@name='quotaSelectdd0']").selectOption("SS");
  await page.getByRole("button",{name:"Got it, Continue"}).click();
  console.log(await page.locator("div.trlist").first().textContent());
  await page.locator("//select[@name='quotaSelectdd0']").selectOption("LD");
  console.log(await page.locator("div.trlist").first().textContent());
  await page.locator("//select[@name='quotaSelectdd0']").selectOption("TQ");
  console.log(await page.locator("div.trlist").first().textContent());
  


})

