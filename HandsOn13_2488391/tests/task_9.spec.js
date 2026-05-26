import  {test,expect} from '@playwright/test';

const loginData=[  
    {username:"standard_user",password:"secret_sauce"},
    {username:"locked_out_user",password:"secret_sauce"},
    {username:"performance_glitch_user",password:"secret_sauce"},
]

test.describe("Login Tests - Data Driven",()=>{
    loginData.forEach((data)=>{
        test(`Login test for ${data.username}`,async({page})=>{
            await page.goto("https://www.saucedemo.com/v1/");

            await page.fill('#user-name',data.username);
            await page.fill('#password',data.password);

            await page.click('#login-button');

            if(data.username==='locked_out_user'){
                await expect(page.locator('[data-test="error"]')).toContainText('locked out')
            }
            else{
                await expect(page).toHaveURL(/inventory/);
            }
        })
    })
})