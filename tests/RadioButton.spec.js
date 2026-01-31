//@ts-check

const{test,expect} = require('@playwright/test');

test('Handling Radio Buttons and CheckBoxes',async function({page}) { 
    await page.goto('https://demoqa.com/automation-practice-form');
    await page.locator('xpath=//label[text()="Male"]').click();
    await page.locator('xpath=//label[text()="Female"]').check();
    await page.locator('xpath=//label[text()="Sports"]').click();
    await page.locator('xpath=//label[text()="Reading"]').click();
    await page.locator('xpath=//label[text()="Music"]').click();
    await page.locator('xpath=//label[text()="Sports"]').click();
    
    await page.waitForTimeout(10000);

    await page.close();

})