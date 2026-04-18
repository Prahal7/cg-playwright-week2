import {test} from '@playwright/test'
test.only("page handling", async({browser}) => {
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto("https://demoapps.qspiders.com/ui/browser?sublist=0");
    // await page.locator('//section[text()="Browser Windows"]').click();
    await page.locator('//a[text()="Multiple Tabs"]').click();

    const [page2, page3, page4] = await Promise.all([
        page.waitForEvent("popup"),
        page.waitForEvent("popup"),
        page.waitForEvent("popup"),
        page.locator('//button[text()="Shop Now"]').click(),
    ]);
    
    await page2.locator('//button[text()="Add to Cart"]').click();
    await page3.locator('//button[text()="Add to Cart"]').click();
    await page4.locator('//button[text()="Add to Cart"]').click();
})