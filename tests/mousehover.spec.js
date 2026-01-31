const{test,expect} = require('@playwright/test')

test("mouseHover",async({page}) => {
    await page.goto('https://freelance-learn-automation.vercel.app/login');

    await page.getByPlaceholder("Enter Email").type("admin@email.com");

    await page.getByPlaceholder("Enter Password").type("admin@123");

    await page.getByRole('button',{name: 'Sign in'}).click();
    
    await page.locator("xpath=//span[text()='Manage']").hover();

    await page.locator("xpath=//a[normalize-space()='Manage Courses']").click();
}) 