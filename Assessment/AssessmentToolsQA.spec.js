import {test,expect} from '@playwright/test'

test("Tools QA", async({page})=>{
    await page.goto("https://demoqa.com/automation-practice-form")
    await page.locator('input#firstName').fill("Zako")
     await expect(page.locator('#firstName')).toHaveValue("Zako");

    await page.locator('input#lastName').fill("Mako")
    await expect(page.locator('#lastName')).toHaveValue("Mako");

    await page.locator('input#userEmail').fill("zakomako@gmail.com")
    await expect(page.locator('#userEmail')).toHaveValue("zakomako@gmail.com");

    await page.locator('input#gender-radio-1').click()
    await expect(page.locator('#gender-radio-1')).toBeChecked();

    await page.locator('input#userNumber').fill("9876543210")
    await expect(page.locator('#userNumber')).toHaveValue("9876543210");

    await page.locator('input#dateOfBirthInput').fill("2004-05-03")
    await expect(page.locator('#dateOfBirthInput')).not.toBeEmpty();

   await page.locator('#subjectsInput').click();
   await page.locator('#subjectsInput').fill('Eng');
   await page.getByText('English', { exact: true }).click();
   await page.locator('#subjectsInput').fill('Math');
   await page.getByText('Maths', { exact: true }).click();
   await expect(page.locator('.subjects-auto-complete__multi-value')).toContainText(['English', 'Maths']);

    await page.locator('input#hobbies-checkbox-1').check()
    await expect(page.locator('#hobbies-checkbox-1')).toBeChecked();

    await page.locator('input#uploadPicture').setInputFiles('C:\\Users\\hp\\Desktop\\zoro.jpeg')
    await expect(page.locator('#uploadPicture')).not.toHaveValue('');

    await page.locator('textarea#currentAddress').fill("India")
    await expect(page.locator('#currentAddress')).toHaveValue("India");
  
    await page.locator('#state').click();
    await page.getByText('NCR', { exact: true }).click();
    await expect(page.locator('#state')).toContainText('NCR');

    await page.locator('#city').click();
    await page.getByText('Delhi', { exact: true }).click();
    await expect(page.locator('#city')).toContainText('Delhi');

    await page.locator('button#submit').click()
   await page.screenshot({ path: 'screenshot/form-submitted.png', fullPage: true });

   // await expect(page.locator(".modal-content")).toHaveScreenshot("form-submitted.png",);
  /* await expect(page.locator(".modal-content")).toHaveScreenshot("form-submitted.png", { maxDiffPixelRatio: 0.05 });*/

})