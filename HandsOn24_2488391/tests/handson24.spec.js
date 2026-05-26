import {test,expect} from '@playwright/test'; 

test("Checked Exception - wait",async({page})=>{
    try{
        await page.waitForTimeout(2000);
        console.log("Wait executed successfully");
    }
    catch(error){
        console.log("Error during wait:",error.message)
    }
})

test("Unchecked Exception-Arithmetic Error",async()=>{
    try{
        const i=9/0;
        console.log(i);
    }
    catch{
        console.log("Arithmetic Exception:",error.message);
    }
})

test("Unchecked exception - Null pointer",async()=>{
    try{
        let obj=null;
        console.log(obj.a);
    }
    catch(error){
        console.log("Null pointer exception",error.message);
    }
});

test('TimeOut exception',async({page})=>{
    await page.goto("https://example.com");
    try{
        await page.waitForSelector('#abcdefgh',{timeout:5000});
    }
    catch(error){
        console.log("TimeOut Exception:",error.message);
    }
});

test("No such session exception",async({page})=>{
    await page.goto("https://example.com");
    await page.close();
    try{
        await page.click('h1');
    }
    catch(error){
        console.log("No such session exception",error.message);
    }
})

test('No such frame exception',async({page})=>{
    await page.goto('https://example.com');
    try{
        const frame=await page.frame({name:'Cognizant'});
        await frame.click('h1');
    }
    catch(error){
        console.log('No such frame exception:',error.message);
    }
})

test('No such window exception',async({context})=>{
    const pages=context.pages();
    try{
        const invalidPage=pages[5];
        await invalidPage.goto('https://example.com');
    }
    catch(error){
        console.log('No such window exception',error.message);
    }
})

