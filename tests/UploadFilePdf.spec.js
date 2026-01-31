const{test,expect} = require('@playwright/test')

test('Pdf UploadFile', async({page}) => { 
    await page.goto('https://practice-automation.com/file-upload/');

    await page.locator("xpath=//input[@id='file-upload']").click();

    await page.setInputFiles("xpath=//input[@id='file-upload']",'tests/FileUpload/Dhanush_Kumar.pdf')

    await page.locator('#upload-btn').click();

    const uploadDone = await page.locator('.wpcf7-response-output')

    await expect(uploadDone).toBeVisible();

    console.log(await uploadDone.textContent());

    await page.waitForTimeout(5000)
})