import{test,expect} from '@playwright/test'

test('Handle Alert' ,async({page}) => {

    await page.goto('https://demo.automationtesting.in/Alerts.html',{ waitUntil: 'domcontentloaded' });
    
    page.on('dialog',async(d) =>{
        expect(d.type()).toContain("alert")

        expect(d.message()).toContain("I am an alert box!")

        await d.accept();

    })

    await page.locator("xpath=//button[@class='btn btn-danger']").click()  

})

test('Handle Confirm Box',async({page}) => {

    await page.goto('https://demo.automationtesting.in/Alerts.html',{ waitUntil: 'domcontentloaded' })

    page.on('dialog', async(dialogWindow) => {

        expect(dialogWindow.type()).toContain("confirm")

        expect(dialogWindow.message()).toContain("Press a Button !")

        await dialogWindow.accept();
       // await dialogWindow.dismiss();
    })

    await page.locator("xpath=//a[text()='Alert with OK & Cancel ']").click();
     await page.locator("xpath=//button[@class='btn btn-primary']").click();
})


test('Handle Prompt Box', async({page}) =>{

    await page.goto('https://demo.automationtesting.in/Alerts.html',{ waitUntil: 'domcontentloaded' })

    page.on('dialog',async(promtWindow) => {

        expect(promtWindow.type()).toContain("prompt")

        expect(promtWindow.message()).toContain("Please enter your name")

        await promtWindow.accept("Dhanush Kumar K N")


    })
    await page.locator("xpath=//a[text()='Alert with Textbox ']").click();

    await page.locator("xpath=//button[text()='click the button to demonstrate the prompt box ']").click();

   
})












 
