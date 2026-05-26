import {test,expect} from 'playwright/test';

test("Task1",async({page})=>{
  await page.goto("https://demo.guru99.com/test/facebook.html");
  const email=await page.locator("#email").fill("test.gmail.com");

  await page.goto("https://demo.guru99.com/test/newtours/");
  const phone=await page.locator("input[name='userName']").fill("TestUserName");

  await page.goto("https://demo.guru99.com/test/facebook.html");
  const name=await page.locator("input.inputtext").first();
  await name.fill("Abi Ayshwariya S");

  await page.goto("https://www.google.com/");
  const searchbox=page.locator("//textarea[@name='q']");
  await searchbox.fill("Abi Ayshwariya");
  const gmail=page.getByRole('link',{name:"Gmail"});
  await gmail.click();
  console.log("Gmail clicked");
  await page.goBack();
  const images=page.getByRole("link",{name:/Images/});
  await images.click();
  console.log("Images clicked");

})

test("CSS Selectors",async({page})=>{
  await page.goto("https://demo.guru99.com/test/facebook.html");
  const email=page.locator("#email");
  await email.fill("email@gmail.com");
  const email1=page.locator("input#email");
  await email1.fill("email1.gmail.com");
  const email2=page.locator(".inputtext").nth(0);
  await email2.fill("ayshu@gmail.com");
  const email3=page.locator("input.inputtext").first();
  await email3.fill("email4@gmail.com");
  const password=page.locator("input[name='pass']");
  password.fill("password");
  const textfield=page.locator("//a[text()='Insurance Project']");
  await textfield.click();
})

test("XPath",async({page})=>{
  await page.goto("https://demo.guru99.com/test/facebook.html");
  const email=page.locator("//input[@id='email']");
  await email.fill("email1@gmail.com");
  const email2=page.locator("//input[contains(@id,'email')]");
  await email2.fill("email2@gmail.com");
  const insurance=page.locator("//a[contains(text(),'Insurance Project')]");
  await insurance.click();
  await page.locator("//input[@id='email']").fill("AbiAyshwariya");
  console.log(await page.locator("//input[@id='email']").inputValue());
  await page.goBack();
  const text1=await page.locator("//center[contains(text(),'DEMO')]");
  console.log(await text1.textContent());
  const text2=await page.locator("//center[starts-with(text(),'This')]");
  console.log(await text2.textContent());
  await page.goto("https://testautomationpractice.blogspot.com/");
  const check=page.locator("//div[contains(@class,'form-check')]/input[@type='checkbox']").last();
  await check.click();
  const phone=await page.locator("//div[contains(@class,'form-group')]/input[@id='phone']");
  await phone.fill("46237679738");

})

test("Relative XPath",async({page})=>{
  await page.goto("https://demo.guru99.com/test/newtours/");
  const username=await page.locator("//input[@name='password']/ancestor::table[1]/tbody/tr[preceding-sibling::tr][1]//input");
  await username.fill("abiayshwariya");
  const password=await page.locator("//input[@name='userName']/ancestor::table[1]/tbody/tr[preceding-sibling::tr[1]][1]//input");
  await password.fill("passoword");
  await page.goto("https://testautomationpractice.blogspot.com/");
  const male=await page.locator("//input[@id='female']/parent::div/preceding-sibling::div/input");
  await male.click();
  const female=await page.locator("//input[@id='male']/parent::div/following-sibling::div/input");
  await female.click();
  await page.goto("https://demo.guru99.com/test/newtours/");
  const submit=await page.locator("//input[@name='password']/ancestor::table[1]/tbody/tr[following-sibling::tr[1]][4]//input");
  await submit.click();
})

test("Shadow DOM Element",async({page})=>{
  await page.goto("https://dev.automationtesting.in/shadow-dom");
  const single=page.locator("#shadow-root >> #shadow-element");
  console.log(await single.textContent());
  const nested=page.locator("#inner-shadow-dom #nested-shadow-element");
  console.log(await nested.textContent());
  const multi=page.locator("#nested-shadow-dom #multi-nested-shadow-element");
  console.log(await multi.textContent());
})

