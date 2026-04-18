import {test, expect} from '@playwright/test'

test("VTech Solutions", async({page})=>{
      await page.goto("https://vinothqaacademy.com/demo-site/");
  await expect(page).toHaveTitle(/Demo Site/);

  
  await expect(page.getByLabel("First Name")).toBeVisible();
  await page.getByLabel("First Name").fill("Zako");
  await page.getByLabel("Last Name").fill("Mako");
  await expect(page.getByLabel("First Name")).toHaveValue("Zako");
  await expect(page.getByLabel("Last Name")).toHaveValue("Mako");

  
  await page.getByLabel("Male", { exact: true }).check();
  await page.getByLabel("TestNG").check();
  await expect(page.getByLabel("TestNG")).toBeChecked();

  
  await page.getByLabel("Street Address").fill("NCR");
  await page.getByLabel("City").fill("Delhi");
  await expect(page.getByLabel("City")).toHaveValue("Delhi");
  await page.locator('//input[@name="vfb-13[address-2]"]').fill("zulu tango");

 
  const firstDropdown = page.locator('(//span[@class="select2-selection select2-selection--single"])[1]' );
  await firstDropdown.click();
  await page.locator('//input[@class="select2-search__field"]').fill("India");
  await page.keyboard.press("Enter");

  await page.locator('//input[@name="vfb-13[zip]"]').fill("zulu tango");


  await page.locator('//input[@id="vfb-18"]').fill("03/05/2000");

  
  await page.getByLabel("Email").fill("zakomako@gmail.com");
  await expect(page.getByLabel("Email")).toHaveValue("zakomako@gmail.com");

  
  const secondDropdown = page.locator('(//span[@class="select2-selection select2-selection--single"])[2]');
  await secondDropdown.click();
  await page.locator('//input[@class="select2-search__field"]').fill("11");
  await page.keyboard.press("Enter");

  const thirdDropdown = page.locator('(//span[@class="select2-selection select2-selection--single"])[3]');
  await thirdDropdown.click();
  await page.locator('//input[@class="select2-search__field"]').fill("55");
  await page.keyboard.press("Enter");

  
  await page.getByLabel("Mobile Number").fill("9876543210");
  await expect(page.getByLabel("Mobile Number")).toHaveValue("9876543210");

  await page.locator('//input[@name="vfb-3"]').fill("33");
  await expect(page.locator('//input[@name="vfb-3"]')).toHaveValue("33");

  
  await page.locator('//textarea[@id="vfb-23"]').fill("zulu tango");
  await page.locator('input#vfb-4').click()

  await page.screenshot({path: "screenshot/vtech.png",fullPage: true});



})