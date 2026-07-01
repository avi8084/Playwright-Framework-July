import{test , expect} from '@playwright/test'

test('Locators Basic', async({page})=>{

    await page.goto("https://www.amazon.com/");

    // getByRole('role' , {name:textvalue});
    
    await page.getByRole('searchbox' , {name:'Search Amazon'}).fill('Laptop');
    await page.getByRole('button' , {name:'Go' ,exact:true}).click();
    await page.waitForTimeout(5000);
})