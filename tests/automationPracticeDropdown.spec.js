const{test,expect} = require('@playwright/test')

test("DropDown Practice", async function({page}) { 

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.getByPlaceholder("Enter Name").type("Dhanush Kumar",{delay:150})

    await page.getByPlaceholder("Enter EMail").type("Dhanushk.n1998@gmail.com",{delay:150})

    await page.getByPlaceholder("Enter Phone").type("8778718287",{delay:150})

    await page.locator("xpath=//textarea[@id='textarea']").type("Plot No:5 ,Ganapathy Nagar - 2, Tajpura Post, Arcot, Ranipet Dist - 632503",{delay:150})

    await page.getByLabel('Male', { exact: true }).click();

    await page.getByText('Sunday').click();

    await page.getByText("Monday").click();

    await page.getByText("Tuesday").click();

    await page.getByText("Wednesday").click();

    await page.getByText("Thursday").click();

    await page.getByText("Friday").click();

    await page.getByText("Saturday").click();

    // const value=await page.locator("css=#country").textContent()

    // console.log("All dropdown Values "+ value);

    // await expect(value.includes("India")).toBeTruthy()

    let country = await page.$("css=#country")

    let allElements = await country.$$("option")

    let ddStatus=false

    for (let i = 0; i < allElements.length; i++) {
            let element = allElements[i]

            let value = await element.textContent()
            console.log("Value from DropDown using For Loop "+value)

            if(value.includes("Japan")){
                ddStatus=true
                break
            }
    }

    await expect(ddStatus).toBeTruthy()

    await page.locator("#colors").selectOption(['Red','Blue','Green','Yellow','White',])

    await page.waitForTimeout(3000)
})  