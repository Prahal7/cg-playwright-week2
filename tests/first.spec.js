import {test} from '@playwright/test'

test("1st example", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator
    await page.waitForTimeout(5000)
    
})