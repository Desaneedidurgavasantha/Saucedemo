import {test,expect} from '@playwright/test';
//test('SauceDemo Login', async ({ page }) => {
//await page.setDefaultTimeout(10000);
//await page.goto('https://demoqa.com/checkbox');
//await page.setDefaultTimeout(10000);
//await page.getByRole('checkbox', { name: 'Home' }).check();
//await page.setDefaultTimeout(50000);
//});
//test('Radio Button', async ({ page }) => {
//await page.setDefaultTimeout(5000);
//await page.goto('https://demoqa.com/radio-button');
//await page.waitForTimeout(3000);
//const yes=await page.locator('//*[@id="yesRadio"]');
//await yes.click();
//await expect(yes).toBeChecked();
//await expect(page.locator('.form-check-label')).toBeChecked();
//await page.waitForTimeout(3000);
//});



//test('Button', async ({ page }) => {

  //  await page.goto('https://demoqa.com/buttons');

    // Double click
    //await page.locator('#doubleClickBtn').dblclick();

    // Verify success message
    //await expect(page.locator('#doubleClickMessage'))
      //  .toHaveText('You have done a double click');

//});

//test('DropDown', async ({ page }) => {

  //  await page.goto('https://demoqa.com/select-menu');
     
    //const drop =page.locator('#oldSelectMenu');
    //await drop.selectOption('2');
   
    //await expect(drop.locator('option:checked')).toHaveText('Green');
     //await page.waitForTimeout(3000);


//});
 //await page.setDefaultTimeout(10000);
//test('Multiselect dropdown', async ({ page }) => {

  //  await page.goto('https://demoqa.com/select-menu');

    // Open custom dropdown
    //await page.locator('#selectMenuContainer').click();
//await page.waitForTimeout(2000);
    // Select Green
  //  await page.setDefaultTimeout(10000);
    //await page.locator('[role="option"]:visible')
    //    .filter({ hasText: 'Green' }).click();
  //      await page.waitForTimeout(2000);
//await page.setDefaultTimeout(10000);
    // Select Blue
    //await page.locator('[role="option"]:visible')
    //    .filter({ hasText: 'Blue' }).click();
  //      await page.setDefaultTimeout(10000);
//await page.waitForTimeout(1000);
    // Select Black
    //await page.locator('[role="option"]:visible')
    //    .filter({ hasText: 'Black' }).click();
  //      await page.waitForTimeout(3000);

//});
test('Multiselect dropdown', async ({ page }) => {
await page.goto('https://demoqa.com/select-menu')
     const mdd = page.locator('.css-13cymwt-control').nth(2);
     await mdd.click();
     await page.waitForTimeout(2000);
     const menu = page.locator('#react-select-4-listbox');
    await menu.getByRole('option', { name: 'Green', exact: true }).click();
    await menu.getByRole('option', { name: 'Blue', exact: true }).click();
    //  await mdd.selectOption('1');
    //  await mdd.selectOption('2');
    //  await mdd.selectOption('3');
     await page.waitForTimeout(2000);
     });

test('iFrame', async ({ page }) => { 
await page.goto('https://demoqa.com/frames'); 
const f = page.frameLocator('#frame1'); 
await expect(f.locator('#sampleHeading')).toHaveText('This is a sample page'); 
}); 







