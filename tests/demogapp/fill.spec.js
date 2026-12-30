import { test, expect } from '@playwright/test';

test('Fill personal details', async ({ page }) => {

    page.setDefaultTimeout(10000);

    await page.goto('https://demoqa.com/');

    await page.getByRole('heading', { name: 'Elements' }).click();

    await page.getByText('Text Box', { exact: true }).click();

    // Fill input fields
    await page.locator('#userName').fill('Tina');
    await page.locator('#userEmail').fill('tina@example.com');
    await page.locator('#currentAddress').fill('Pune');
    await page.locator('#permanentAddress').fill('Maharashtra');

    // Verify input values
    await expect(page.locator('#userName')).toHaveValue('Tina');
    await expect(page.locator('#userEmail')).toHaveValue('tina@example.com');

    // Submit form
    await page.locator('#submit').click();

    // Verify submitted details
    await expect(page.locator('#name')).toHaveText('Name:Tina');
    await expect(page.locator('#email')).toHaveText('Email:tina@example.com');
});