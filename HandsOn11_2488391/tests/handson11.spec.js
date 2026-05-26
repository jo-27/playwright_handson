import {test,expect} from '@playwright/test';

test("1. Power Finance Co", async ({ page }) => {
  await page.goto("https://demo.guru99.com/test/web-table-element.php");
  const stock = page.locator(
    "//table/tbody/tr/td[1]/a[contains(text(),'Power Finance Co')]//parent::td/parent::tr"
  );
  const text=await stock.textContent();
  console.log(text);
});

test("2. Singapore Dollar Rates",async({page})=>{
  await page.goto("https://money.rediff.com/tools/forex");
  const sdg=page.locator('//table[@class="dataTable"]/tbody/tr/td[1][contains(text(),"Singapore Dollar (SGD)")]/following-sibling::td');
  const price=await sdg.textContent();
  console.log("Singapore Dollar SDG: ",price);
})

test("3. Visit EMI Calculator page & print particular Year",async({page})=>{
  await page.goto("https://emicalculator.net/home-loan-emi-calculator/");
  await page.locator("#homeprice").fill("2500000");
  await page.locator("#downpayment").fill("40");
  await page.locator("#homeloaninsuranceamount").fill("500");
  await page.locator("#homeloanamount").fill("5000000");
  await page.locator("#homeloaninterest").fill("10");
  await page.locator("#homeloanterm").fill("30");
  await page.locator("#loanfees").fill("0.50");
  await page.locator("#startmonthyear").click();
  await page.locator('//div[@class="datepicker-months"]/table/tbody/tr/td/span[text()="Nov"]').click();
  await page.locator('#year2030').click();
  const rows=await page.locator('//tr[@id="monthyear2030"]/td//tbody/tr');
  var table=[]
  for(let i=0;i<await rows.count();i++){
    var rowapp=[];
    let cells=await rows.nth(i).locator("td");
    for(let j=0;j<await cells.count();j++){
      rowapp.push(await cells.nth(j).textContent());
    }
    table.push(rowapp);
  }
  console.log(table);
})

test("4. Print Yearwise EMI Details",async({page})=>{
  await page.goto("https://emicalculator.net/home-loan-emi-calculator/");
  await page.locator("#homeprice").fill("2500000");
  await page.locator("#downpayment").fill("40");
  await page.locator("#homeloaninsuranceamount").fill("500");
  await page.locator("#homeloanamount").fill("5000000");
  await page.locator("#homeloaninterest").fill("10");
  await page.locator("#homeloanterm").fill("30");
  await page.locator("#loanfees").fill("0.50");
  await page.locator("#startmonthyear").click();
  await page.locator('//div[@class="datepicker-months"]/table/tbody/tr/td/span[text()="Nov"]').click();
  const rows=await page.locator('//div[@id="paymentschedule"]/table/tbody/tr');
  var table=[];
  for(let i=0;i<await rows.count();i++){
    var rowapp=[];
    var cells=await rows.nth(i).locator("td");
    var cellcount=await cells.count();
    for(let j=0;j<cellcount;j++){
      rowapp.push(await cells.nth(j).textContent());
    }
    table.push(rowapp);
  }
  console.log(table);

})

test("5. Printing Best Large Capital Funds",async({page})=>{
  await page.goto("https://www.moneyworks4me.com/");
  await page.getByRole("button",{name:"Funds"}).first().hover();
  await page.locator('//li/a/span[contains(text(),"Best Large Cap Funds")]').first().click();
  var rows=await page.locator('//table[@id="mfTable"]/tbody/tr');
  for(let i=0;i<await rows.count();i++){
    var cell=await rows.nth(i).locator('td div div a');
    console.log(await cell.textContent());
  }
})


