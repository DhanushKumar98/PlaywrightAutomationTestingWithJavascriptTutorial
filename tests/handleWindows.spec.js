const{test,expect} = require('@playwright/test')

test('Handling with Multiple Tabs',async({browser}) => { 

  const context = await browser.newContext()

  const page = await context.newPage();

  await page.goto('https://freelance-learn-automation.vercel.app/login')

 
 const[newPage] = await Promise.all
 
        ( 
             [ 
                context.waitForEvent("page"),
                
                page.locator("(//a[contains(@href,'facebook')])[1]").click()
             ]
        )

        await newPage.waitForTimeout(5000)

        await newPage.locator("(//input[@name='email'])[2]").fill("dhanushkumark.n1998@gmail.com")

        await newPage.locator("(//input[@name='pass'])[2]").fill("Sachin@123")

        await page.waitForTimeout(3000)

        await newPage.close()

        await page.locator("#email1").fill("Dhanush Kumar K N")

        await page.locator("#password1").fill("Sachin")
})