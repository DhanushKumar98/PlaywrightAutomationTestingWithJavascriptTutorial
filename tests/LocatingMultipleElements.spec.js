import{test,expect} from '@playwright/test';

test('LocatingMultipleElements',async({page}) => { 

    await page.goto('https://www.demoblaze.com/index.html');

    const pageTitle = await page.title();
    console.log("Page Title is: "+pageTitle);

    await expect(page).toHaveTitle('STORE');

    const pageURL=await page.url();
    console.log("Page URL is: "+pageURL);

    await expect(page).toHaveURL('https://www.demoblaze.com/index.html')

    // // Multiple Elements Links 
    // const links=await page.$$('a');
    // for(const link of links){ 
    //     const linktext=await link.textContent();
    //     console.log(linktext);
    // }
     
   // page.waitForSelector("//div[@id='tbodyid']//div//h4/a")

   
    const products = await page.$$("xpath=//div[@id='tbodyid']//h4/a");

    for(const product of products){
        const prodName = await product.textContent();
        console.log(prodName);
    }

    


})