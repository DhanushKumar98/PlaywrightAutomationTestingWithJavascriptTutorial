const{test,expect} = require('@playwright/test');

test('Verify Error Message' , async function({page}) { 
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByPlaceholder("Username").type("Admin",{delay:200});

    await page.getByPlaceholder("Password").type("adminasdas",{delay:100});

    await page.getByRole('button',{name: "Login"}).click();
    //await page.locator("xpath=//button[normalize-space()='Login']").click();

    const errorMessage = await page.locator("xpath=//p[contains(@class,'oxd-text oxd-text--p oxd-alert-content-text')]").textContent()

    console.log("Error Message is "+errorMessage);

    expect(errorMessage.includes("Invalid")).toBeTruthy()

    expect(errorMessage==="Invalid credential").toBeTruthy()


})