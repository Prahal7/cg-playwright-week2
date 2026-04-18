import {test, chromium} from '@playwright/test'

/*test("browser controls", async({page})=>{
    await page.goto("https://amazon.in/")

   // let viewportsize = await page.setViewportSize{width: 720, height: 720}

    let size= await page.viewportSize()
    console.log(size);

   
})*/
test("browser fixture", async({browser, browserName})=>{
   
    let context = await browser.newContext();
    let page= await context.newPage();
    await page.goto("https://flipkart.in/")
    let title = await page.title();
    console.log(title)
    console.log(await page.url())

    await page.screenshot({path:"screenshot/ss.png"});
    
    console.log(browserName)
    
})