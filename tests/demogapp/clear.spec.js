import { test, expect } from '@playwright/test';

test('Clear the details', async ({ page }) => {

    page.setDefaultTimeout(10000);

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Username').clear();
     await page.waitForTimeout(7000);
    await page.getByPlaceholder('Password').fill('secret_sauce');
     //await page.waitForTimeout(7000);
      //await page.clear();


});