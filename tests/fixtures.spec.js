import {test} from '@playwright/test'
test("page", async({page})=>{
    await page.goto("https://www.amazon.in/");
})

test("browsers", async({page, browserName})=>{
    let context = await browser.newContext();
    let page = await context .newPage();
    await page.goto("https://www.amazon.in/");
    console.log(browserName);
})