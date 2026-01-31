const{test,expect} = require('@playwright/test')

test("Single File", async({page}) => { 
    await page.goto('https://www.ilovepdf.com/pdf_to_excel')

   // await page.waitForSelector('#pickfiles')
    await page.locator("//span[normalize-space()='Select PDF file']").click();

   // await page.locator("//span[normalize-space()='Select PDF file']").setInputFiles('tests/FileUpload/Dhanush_Kumar.pdf');
    await page.setInputFiles("input[type='file']", 'tests/FileUpload/Dhanush_Kumar.pdf');
    await page.waitForTimeout(5000);

})

/*test("Multiple File",async({page}) => {

})*/