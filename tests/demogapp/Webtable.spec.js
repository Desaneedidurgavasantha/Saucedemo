
import {test,expect} from '@playwright/test';

test('Webtable', async ({ page }) => {
    await page.goto('https://demoqa.com/');
    await page.setDefaultTimeout(5000);
    await page.getByText('Elements').first().click();
    await page.waitForTimeout(10000);
    await page.getByText('Web Tables').click();
    await page.waitForTimeout(10000);
    await page.getByRole('button',{ name: 'Add' }).click();
    await page.waitForTimeout(5000);
    await page.getByPlaceholder('First Name').fill('Durga');
    await page.getByPlaceholder('Last Name').fill('Desaneedi');
    await page.getByPlaceholder('name@example.com').fill('dedurga132@gmail.com');
    await page.getByPlaceholder('Age').fill('23');
    await page.getByPlaceholder('Salary').fill('10000000');
    await page.getByPlaceholder('Department').fill('Automation Testing');
    await page.getByRole('button',{ name:'Submit'}).click();
    await page.waitForTimeout(1000);

});