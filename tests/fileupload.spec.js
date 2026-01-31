const{test,expect} = require('@playwright/test');

test("Verify File Upload" , async({page}) => { 
    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.locator("css=#file-upload").setInputFiles("tests/upload/Dhanush_Kumar.pdf")

    await page.locator("#file-submit").click();

    await expect(await page.locator("//h3")).toHaveText("File Uploaded!")


    

//tests/upload/Dhanush_Kumar.pdf
})