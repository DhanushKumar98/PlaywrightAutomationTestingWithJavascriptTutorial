const{test,expect} = require('@playwright/test')

test('Handling Frames',async({page}) => { 

    await page.goto('https://docs.oracle.com/javase/8/docs/api/')

    const iframe = await page.frameLocator("//frame[@name='packageListFrame']")

    await iframe.locator("xpath=//a[text()='java.applet']").click();

    const frame1 = await page.frameLocator("//frame[@name='classFrame']")

    await frame1.locator("//a[text()='compact1']").click();

    const frame2 = await page.frameLocator("frame[name='packageFrame']")
    
    await frame2.locator("//span[text()='AppletContext']").click()

    await page.pause()


})