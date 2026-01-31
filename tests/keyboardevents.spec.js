const{test,expect} = require('@playwright/test')

test('KeyboardEvents' , async({page}) => { 
    await page.goto('https://www.saucedemo.com/')

   // await page.locator("#user-name").type("Mukesh Otwani")
    // await page.keyboard.press("Enter")

    // await page.keyboard.press("Control+A")

    // await page.keyboard.press("Control+C")

    // await page.keyboard.press("Backspace")

    // await page.keyboard.press("Control+V")

    await page.locator("#user-name").focus()

    await page.keyboard.type("Dhanush Kumar!")

    await page.keyboard.press("ArrowLeft")

    await page.keyboard.down("Shift")

    for(let i=0;i<6;i++){
        await page.keyboard.press("ArrowLeft")
    }

    await page.keyboard.up("Shift")

    await page.keyboard.press("Backspace")




  
    
    
})