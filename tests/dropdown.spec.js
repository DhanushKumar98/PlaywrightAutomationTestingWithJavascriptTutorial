const {test,expect} = require('@playwright/test');

test("Select Values From dropDown",async function({page}) { 
    await page.goto('https://freelance-learn-automation.vercel.app/signup')

    await page.locator("#state").selectOption({value:"Himachal Pradesh"})

    
    await page.waitForTimeout(3000)

    await page.locator("#state").selectOption({index:4})

    await page.locator("#state").selectOption({index:2})

    await page.locator("#state").selectOption({index:3})

    await page.locator("#state").selectOption({index:5})

    await page.locator("#state").selectOption({index:6})

    await page.locator("#state").selectOption({index:7})

    await page.locator("#state").selectOption({index:8})

    await page.locator("#state").selectOption({index:8})

    /// Single Value Select in dropdown

   /* const value = await page.locator("#state").textContent()

    console.log("All DropDown Values "+value);

    await expect(value.includes("Tamil Nadu")).toBeTruthy()
    */

    let state = await page.$("#state")
    
    let allElements = await state.$$("option")

    let ddStatus=false

    for(let i =0;i<allElements.length;i++){
       let element= allElements[i]

       let value =await element.textContent()

        console.log("Value from Dropdown using for loop "+value);

       if(value.includes("Rajasthan")){
            ddStatus=true
            break
       }       
    }
    await expect(ddStatus).toBeTruthy()

    await page.locator("#hobbies").selectOption(['Playing','Swimming'])

    await page.waitForTimeout(3000)



})