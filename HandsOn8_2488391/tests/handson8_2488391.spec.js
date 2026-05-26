import {test,expect} from '@playwright/test';

test("1.Clicking the Get Started Button",async({page})=>{
  await page.goto("https://www.browserstack.com/");
  const getstarted=await page.getByLabel("Get started free").first();
  const cssvalue=await getstarted.evaluate(el=>{
    return window.getComputedStyle(el).backgroundColor;    
  })
  console.log("Get Started Button Color: ",cssvalue);
  const getStarted1=await page.getByLabel("Get started free").first();
  await getStarted1.hover();
  const cssvalue1=await getStarted1.evaluate(el=>{
    return window.getComputedStyle(el).backgroundColor;
  })
  console.log("Hovered Get Started Button Color: ",cssvalue1);
  const viewbutton=await page.locator('//a[text()=" View Pricing"]');
  await viewbutton.scrollIntoViewIfNeeded();
  await viewbutton.click();
})

test("2. Double Click Action",async({page})=>{
  await page.goto("https://www.browserstack.com/");
  const getstarted=await page.getByLabel("Get started free").first();
  await getstarted.dblclick();
})

test("3. Upload file from Local Drive",async({page})=>{
  await page.goto("https://demo.guru99.com/test/upload/", {
    waitUntil: "domcontentloaded"
  });
  await page.setInputFiles('//input[@type="file"]','filetoUpload/HandsOn2_2488391.docx');
  await page.locator("#terms").click();
  await page.locator("#submitbutton").click();
  console.log("Displayed Message: ",await page.locator('h3#res').textContent());
})

test("4. Print the tooltip",async({page})=>{
  await page.goto("https://demo.guru99.com/test/tooltip.html");
  await page.locator("#download_now").hover();
  const tooltip=await page.locator("div.tooltip");
  console.log(await tooltip.textContent());
})

test("5. Drag and drop option ",async({page})=>{
  await page.goto("https://demo.guru99.com/test/drag_drop.html");
  const bank=await page.locator('//li/a[contains(text(),"BANK")]');
  const debit_acc=await page.locator('ol#bank');
  await bank.dragTo(debit_acc);
  const sales=await page.locator('//li/a[contains(text(),"SALES")]');
  const credit_acc=await page.locator('ol#loan');
  await sales.dragTo(credit_acc);
  const five=await page.locator('//li/a[text()=" 5000 "]');
  const debit=await page.locator("ol#amt7");
  const credit=await page.locator("ol#amt8");
  await five.dragTo(debit);
  await five.dragTo(credit);
  const tb_debit = await page.locator("div#t7");
  const tb_credit=await page.locator("div#t8");
  await expect(tb_credit).toHaveText(" 5000 ");
  await expect (tb_debit).toHaveText(" 5000 ");
  await page.pause();
})

test("6. Copy and Paste Operations",async({page})=>{
  await page.goto("https://www.tutorialspoint.com/selenium/practice/register.php");
  const firstname=await page.locator("#firstname");
  await firstname.fill("Selenium");
  const lastname=await page.locator("#lastname");
  await lastname.fill("Test123456");
  
  const username=await page.locator("#username");
  const password=await page.locator("#password");

  await firstname.dblclick();
  await firstname.press("Control+C");
  await username.press("Control+V");
  await lastname.dblclick();
  await lastname.press("Control+C");
  await password.press("Control+V");
  await page.locator('//input[@type="submit"]').click();
  await page.reload();
  await firstname.inputValue()==="";
  await lastname.inputValue()==="";
  await username.inputValue==="";
  await password.inputValue==="";

})

test("Read Content from browser window",async({page})=>{
  await page.goto("https://www.tutorialspoint.com/selenium/practice/browser-windows.php");
  const [newPage]=await Promise.all([
    page.waitForEvent("popup"),
    page.locator('//button[@title="New Tab"]').click(),
  ]);
  await newPage.waitForLoadState();
  const text=await newPage.locator("//body").textContent();
  console.log(text);
  await page.bringToFront();
  const [newWindow]=await Promise.all([
    page.waitForEvent("popup"),
    await page.locator('//button[text()="New Window"]').click(),    
  ])
  await newWindow.waitForLoadState();
  const text1=await newWindow.locator("//body").textContent();
  await newWindow.close();
  console.log(text1);
  await page.bringToFront();
  const [newWindowMessage]= await Promise.all([
     page.waitForEvent("popup"),
     await page.locator("//button[text()='New Window Message']").click(),
  ])
  const text2=await newWindowMessage.locator("//body").textContent();
  console.log(text2);
  await newWindow.close();
})

test("8. Read the content from different iframe",async({page})=>{
  await page.goto("https://www.tutorialspoint.com/selenium/practice/frames.php");
  const frame=await page.frame({url:"https://www.tutorialspoint.com/selenium/practice/new-tab-sample.php"});
  const text=await frame.locator("//body").textContent();
  console.log("Frame1: Contents: ",text);

  const frame2=await page.frame({url:"https://www.tutorialspoint.com/selenium/practice/new-tab-sample.php"});
  const text2 = await frame.locator("//body").textContent();
  console.log("Frame2: Contents: ",text2);
})

test("9. Read the contents from the nested frame: ",async({page})=>{
  await page.goto("https://www.tutorialspoint.com/selenium/practice/frames.php");
  await page.locator('//a[text()=" Nested Frames"]').click();
  const frame1=await page.frame({url:"https://www.tutorialspoint.com/selenium/practice/new-tab-sample.php"});
  const text1=await frame1.locator("//body");
  console.log("Frame1 Contents: ",text1);
})


test.only("10.Print Cookie Information from DemoQA", async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://demoqa.com/login", {
    waitUntil: "domcontentloaded"
  });

  await page.fill("#userName", "Abi");
  await page.fill("#password", "ayshu@212004");
  await page.click("#login");
  await page.locator("#submit").waitFor({ timeout: 10000 });
  const cookies = await context.cookies();

  console.log("---- COOKIE DETAILS ----");

  for (const cookie of cookies) {
    console.log("Name  :", cookie.name);
    console.log("Value :", cookie.value);
    console.log("Domain:", cookie.domain);
    console.log("Path  :", cookie.path);
    console.log("------------------------");
  }
});
