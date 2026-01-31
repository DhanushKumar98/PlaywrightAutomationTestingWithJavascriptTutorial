const {test,expect} = require('@playwright/test');

test('Handling Select Based Dropdown',async function({page}) { 

    await page.goto('https://www.saucedemo.com/');

    await page.locator('xpath=//input[@id="user-name"]').fill("standard_user");
    await page.locator('xpath=//input[@id="password"]').fill("secret_sauce");
    await page.locator('xpath=//input[@id="login-button"]').click();

    await page.locator('xpath=//select[@class="product_sort_container"]').selectOption({label: 'Name (Z to A)'});

    await page.waitForTimeout(10000);
})