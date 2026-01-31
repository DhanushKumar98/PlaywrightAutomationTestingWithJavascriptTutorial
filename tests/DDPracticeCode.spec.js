const{test,expect} = require('@playwright/test');
const { hasUncaughtExceptionCaptureCallback } = require('process');

test("Check Dropdown Functionality", async function({page}) { 
    await page.goto('https://freelance-learn-automation.vercel.app/signup');

    await page.getByPlaceholder("Name").type("Dhanush Kumar K N",{delay:150})

    await page.getByPlaceholder("Email").type("Dhanuskumark.n1998@gmail.com",{delay:150})

    await page.getByPlaceholder("Password").type("Sachin@1998",{delay:150})

    await page.getByLabel("Java").click();

    await page.getByLabel("Selenium").click();

    await page.getByLabel("Playwright").click();

    await page.getByLabel("Cypress").click();

    await page.getByLabel("Cypress").check();

    await page.locator("css=#gender2").click();

    await page.locator("css=#gender1").click();

    // handle the Dropdown standard way without loops
    
    // const values = await page.locator("#state").textContent()

    // console.log("All dropdown Values "+values)

    // await expect(values.includes("Karnataka")).toBeTruthy()

    // Second way to handle the Dropdown with for loops

    let states =  await page.$("#state")

    let allStates = await page.$$("option")

    let ddStatus = false

    for (let i = 0; i < allStates.length; i++) {
        let element = allStates[i];
        let value = await element.textContent()
        console.log("Value for using DropDown for loop "+value)

        if(value.includes("Tamil Nadu")){
            ddStatus=true
            break
        }
    }
    await expect(ddStatus).toBeTruthy()

    await page.locator("css=#hobbies").selectOption(['Playing','Reading','Swimming','Singing','Dancing'])

    await page.waitForTimeout(4000)
})
