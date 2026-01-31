import { test,expect } from "@playwright/test";

test('Locators',async({page}) =>{ 

   await page.goto('https://www.demoblaze.com/index.html')

    // Click on login button - property
   //await page.locator('id=login2').click();

   await page.click('id=login2')

   // provide username - css
   //await page.locator('#loginusername').fill("pavanol")
     await page.fill('#loginusername','pavanol')
    //await page.type('#loginusername','pavanol')

    // provide password 
    await page.fill("css=input[id='loginpassword']",'test@123')

    // Click on Login Button
    await page.click("xpath=//button[normalize-space()='Log in']")

    //Verify Logout link presence

   const logoutlink= await page.locator("xpath=//a[normalize-space()='Log out']")

   await expect(logoutlink).toBeVisible();

   await page.close();


})