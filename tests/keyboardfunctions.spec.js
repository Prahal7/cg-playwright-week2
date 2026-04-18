import{test} from '@playwright/test'


test("keyboard", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

    await page.getByLabel('Name').click()
    await page.keyboard.insertText("zako")
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');
    
    await page.keyboard.insertText("zako@gmail.com")
    await page.keyboard.press('Control+A')
    await page.keyboard.press('Control+c')
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab');
    await page.keyboard.press('Control+V')
    await page.pause()
})