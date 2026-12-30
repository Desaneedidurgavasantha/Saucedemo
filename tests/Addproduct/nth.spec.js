import {test,expect} from '@playwright/test';

test('Login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/'); 
    await page.getByText('Swag Labs');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForTimeout(1000);
   await expect(page).toHaveURL(/inventory\.html/);
    await page.waitForTimeout(1000);
    await page.getByText('Products');
     await expect(page.locator('.title')).toHaveText('Products');
     //await page.waitForTimeout(10000);
    // await page.getByText('Sauce Labs Backpack').click();
    // await page.getByText('Sauce Labs Backpack');
     const button =await page.getByRole('button', { name: 'Add to cart' });
     await button.last(4).click();// By using index number
      await page.waitForTimeout(3000);
      await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

      await page.locator('.shopping_cart_link').click();
      await expect(page).toHaveURL(/cart\.html/);

      await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
      await page.getByRole('button', { name: 'Checkout' }).first().click();
      await page.getByPlaceholder('First Name').fill('Durga');
      await page.getByPlaceholder('Last Name').fill('Desaneedi');
      await page.getByPlaceholder('Zip/Postal Code').fill('411001');
       await page.getByRole('button', { name: 'Continue' }).first().click();
       await page.getByText('Checkout: Overview');
       await page.getByRole('button', { name: 'Finish' }).first().click();
       await expect(page.getByText('Thank you for your order!')).toBeVisible();
       await page.waitForTimeout(1000);
       await page.getByRole('button', { name: 'Back Home' }).first().click();
       await page.waitForTimeout(1000);
        await page.getByText('Swag Labs');
        await page.waitForTimeout(1000);
});