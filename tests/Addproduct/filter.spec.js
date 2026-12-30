// Filtering methods of playwright:
//There are two types of filtering methods: 1) hasText  2) has 

import { test, expect } from '@playwright/test';
import { clear } from 'node:console';

test ('login to hrm',async({page})=>{
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder("Username").fill('standard_user');

    await page.getByPlaceholder("Password").fill('secret_sauce');

    await page.getByRole('button', {name:'login'}).click();
    await page.waitForTimeout(2000);

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();
    await page.waitForTimeout(2000);

    // here we use hasText filtering method to filter out the products with same structure using thier common class name.
    const product =page.locator('.inventory_item').filter({has: page.getByText('Sauce Labs Bike Light')});
    await page.waitForTimeout(2000);
    await product.locator('button').click();
    await page.waitForTimeout(2000);

    await page.locator('.shopping_cart_link').click();
    await page.waitForTimeout(2000);

    await page.locator('#checkout').click();
    await page.waitForTimeout(2000);

    await expect(page.getByText('Checkout: Your Information')).toBeVisible();

    await page.getByPlaceholder('First Name').fill("Shravani");
    await page.getByPlaceholder('Last Name').fill("Yeola");
    await page.getByPlaceholder('Zip/Postal Code').fill("411033");
    await page.waitForTimeout(2000);

    await page.locator('#continue').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
    await page.waitForTimeout(2000);


    await page.locator('#finish').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
    await page.waitForTimeout(2000);
    await page.locator('#back-to-products');


});