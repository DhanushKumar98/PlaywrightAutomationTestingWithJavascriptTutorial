import{test,expect} from '@playwright/test';

test('get started link',async function({page}) { 
    await page.goto('https://playwright.dev/');

    //click the get started link
    await page.getByRole('link' ,{name: 'Get started'}).click();

    //Expects the URL to Contain into.
    await expect(page).toHaveURL(/.*intro/);


}); 