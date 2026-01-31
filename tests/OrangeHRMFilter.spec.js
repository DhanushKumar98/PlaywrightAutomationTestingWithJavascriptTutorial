import{test,expect} from '@playwright/test';

test('Filtering Locators', async ({page}) =>  { 

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator('xpath=//input[@name="username"]').fill("Admin");
    await page.locator('xpath=//input[@name="password"]').fill("admin123")
    await page.getByRole('button', {name: 'Login'}).click();

    // Filer by text
    
    //await page.getByRole('listitem').filter({hasText:'Recruitment'}).click();

    //Filter by child/descendant

    await page.getByRole('listitem').filter({has: page.getByRole('link' ,{name:'Leave'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link' ,{name: 'Admin'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link',{name: 'PIM'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link' ,{name: 'Time'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link',{name: 'Recruitment'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link',{name: 'My Info'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link',{name: 'Performance'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link',{name: 'Directory'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link',{name: 'Maintenance'})}).click();
    await page.locator('xpath=//input[@name="password"]').fill("admin123");
    await page.locator('xpath=//button[normalize-space()="Confirm"]').click();
    await page.getByRole('listitem').filter({has: page.getByRole('link',{name: 'Claim'})}).click();
    await page.getByRole('listitem').filter({has: page.getByRole('link',{name: 'Buzz'})}).click();

   // await page.waitForTimeout(10000);

})