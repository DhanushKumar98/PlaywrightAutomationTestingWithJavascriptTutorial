const{test,expect} = require("@playwright/test")

test("Naukari Login And Search Job Functionality" , async({page}) =>{

   await page.goto("https://www.naukri.com/nlogin/login")

   await page.locator("xpath=//input[@id='usernameField']").type("dhanushkn198@gmail.com" , {delay:150});

   await page.locator("//input[@id='passwordField']").type("DHANUSH@123",{delay:150});

   await page.locator("//small[text()='Show']").click();

   await page.locator("//button[text()='Login']").click();

   await page.locator("//span[text()='Search jobs here']").click();

   await page.getByPlaceholder("Enter keyword / designation / companies").type("QA",{delay:150})

   await page.waitForSelector("xpath=//ul[@class='layer-wrap']/li")

   const element = await page.$$("xpath=//ul[@class='layer-wrap']/li")

   for(let i=0;i<element.length;i++){
        const text = await element[i].textContent() 
        if(text.includes("automation")){
            await element[i].click()
            break
        }
   }

   
        // Keyboad Actions

//    await page.keyboard.press("ArrowDown")

//    await page.keyboard.press("ArrowDown")   
   
//    await page.keyboard.press("Enter")

   await page.getByPlaceholder("Select experience").click();

   await page.locator("xpath=//span[text()='5 years']").click();

   await page.getByPlaceholder("Enter location").type("Chennai",{delay: 150})

   await page.locator("xpath=//b[text()='Chennai']").hover();

   await page.locator("xpath=//b[text()='Chennai']").click();

   await page.locator("//span[text()='Search']").click();

   

   




  await page.pause();



})