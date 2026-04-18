import {test} from '@playwright/test'

/*test("amazon-script", async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('//*[@id="twotabsearchtextbox"]').fill("mobile")

    await page.locator('//*[@id="nav-search-submit-button"]').click();
    await page.locator('//*[@id="p_n_g-1003517064111/51258698031"]/span/a/div/label/i').click();
    await page.screenshot({ path: 'amazon-result.png' });

})*/
/*test("cricket", async({page}) => {
    await page.goto("https://www.cricbuzz.com/");
     await page.locator('//a[text()="Live Scores"]').click()
     
     await page.locator('(//span[text()="Scorecard"])[1]').click()
    let x= await page.locator('(//a[text()="Kavin Neeraj Chaddha"])[5]/../../div[2]').textContent();
    console.log(x)
})*/
test("joote", async({page})=>{
await page.goto("https://www.amazon.in/");
    await page.locator('//label[text()="Search Amazon.in"]/following-sibling::input').fill("shoes");
    await page.locator('//label[text()="Search Amazon.in"]/parent::div/parent::div/following-sibling::div/descendant::input').click();
    //let shoename = await page.locator('(//div[@class="a-section a-spacing-micro"])[1]/descendant::span[@class="a-truncate-cut"]').textContent();
    //console.log(shoename);
    let shoes= await page.locator('(//span[@class="a-truncate-cut"])[2]').textContent()
    console.log(shoes)
    let shoeprice = await page.locator('(//div[@class="a-section a-spacing-micro"])[1]/following-sibling::div/descendant::span[1]/span[@class="a-offscreen"]').textContent();
    console.log(shoeprice);
    let boththings = await page.locator('(//div[@class="a-section a-spacing-micro"])[1]/descendant::span[@class="a-truncate-cut"] | (//div[@class="a-section a-spacing-micro"])[1]/following-sibling::div/descendant::span[1]/span[@class="a-offscreen"]').allTextContents();
    console.log(boththings);

})
