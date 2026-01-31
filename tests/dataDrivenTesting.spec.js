import{test,expect} from '@playwright/test';
//Data driven Testing by JSON File.......
import testData from '../tests/testData.json' assert { type : 'json'};

test('Login To Application',async({page}) =>{ 
    
    await page.goto('https://freelance-learn-automation.vercel.app/signup')

    await page.getByPlaceholder('Name').fill(testData.address.area)
    await page.getByPlaceholder('Email').fill(testData.email)
    await page.getByPlaceholder('Password').fill(testData.password)

    await page.getByRole('checkbox',{name: 'Cypress'}).check();

    await page.getByRole('checkbox', { name: 'Playwright' }).check();

    await page.getByRole('checkbox',{name: 'Python'}).check();

    await page.getByRole('checkbox',{name: 'AWS'}).check();

    await page.locator("//input[@id='gender2']").check();
    
    //await page.selectoption('#state',{label: 'Assam'});

   


    await page.locator("#hobbies").selectoptions(['Playing','Reading','Swimming','Singing','Dancing'])
  

    await page.pause();


})

