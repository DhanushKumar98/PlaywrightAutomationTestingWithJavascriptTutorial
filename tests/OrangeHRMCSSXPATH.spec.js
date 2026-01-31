import{test,exact} from '@playwright/test';

test('OrangeHRM CSS And XPATH demo',async function({page})  { 

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByLabel('Password');
    console.log(await page.getByLabel('Password'));


    await page.locator('xpath=//input[@name="username"]').fill("Admin");
    await page.locator('xpath=//input[@name="password"]').fill("admin123");
    await page.getByRole('button',{name:'Login'}).click();

    await page.waitForTimeout(10000);


})