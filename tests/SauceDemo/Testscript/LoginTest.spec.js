import { test, expect } from '@playwright/test';

import { LoginAction } from '../Pageaction/LoginPageAction.js';

test('SauceDemo Login Test', async ({ page }) => {
        
    // await page.setDefaultTimeout(40000);
    // Create LoginAction object
    const login = new LoginAction(page);

    // Launch application
    await login.launchApplication(
        'https://www.saucedemo.com/'
    );

    // Enter credentials and login
    await login.loginToApplication(
        'problem_user',
        'secret_sauce'
    );

    // Verify Products page
    await expect(login.productsTitle)
        .toHaveText('Products');

    // Verify successful navigation
    await expect(page)
        .toHaveURL(/inventory.html/);

});