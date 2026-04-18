import {test} from '@playwright/test'

test("1st example", async({page})=>{
   /* await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.getByLabel('Name',{exact:true}).fill("Tango")
    await page.getByLabel('Email').fill("tango@gmail.com")
    await page.getByLabel('Password').fill("Tango@123")
    await page.getByPlaceholder('Enter your name', {exact:true})
    await page.getByRole("button", {name:"Submit", exact:true})
    await page.locator("//*[local-name()="svg"]")
    await page.getByText('Register').click();
    await page.getByAltText*/

    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.getByText('Name').fill("zako")
    await page.keyboard().type()
    await page.getByLabel().insertText()

})