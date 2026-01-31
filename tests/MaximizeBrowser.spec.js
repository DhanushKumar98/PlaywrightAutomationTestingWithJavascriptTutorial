const{test,expect} = require('@playwright/test')

test.use({viewport:{width:1500,height:1000}})

test('Maximize Browser',async function({page}) {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    console.log (await page.viewportSize().width);

    console.log (await page.viewportSize().height);

    await page.getByPlaceholder("Username").type("Admin")

    await page.getByPlaceholder("Password").type("admin123")

    await page.locator("xpath=//button[normalize-space()='Login']").click();

    await page.getByAltText('profile picture').click();

    await page.getByText('Logout').click();

    await expect(page).toHaveURL(/login/)


})