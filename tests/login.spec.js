import {test} from '@playwright/test'

/*test("login", async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await page.locator('input#username').fill("student")
     await page.locator('input#password').fill("Password123")
     await page.locator('.btn').click()
    
     await page.locator('.wp-block-button__link.has-text-color.has-background.has-very-dark-gray-background-color').click()
})*/
/*test("register", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.locator('input#name').fill("vatan")
    await page.locator('input#email').fill("vatanmakri@gmail.com")
    await page.locator('input#password').fill("Vatan@15")
    await page.locator('[type="submit"]').click()
})*/
test("gui elements", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('input#name').fill("zako")
    await page.locator('input#email').fill("zako@gmail.com")
    await page.locator('input#phone').fill("8765432234")
    await page.locator('#textarea').fill("pentagon")
    await page.locator('.#male')
})