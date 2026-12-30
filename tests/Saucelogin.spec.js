import {test ,expect} from "@playwright/test";

test('Fill the Text Box Form',async ({page}) => {

    await page.goto('https://demoqa.com/');
    
    await page.getByText('Elements').first().click();
    await expect(page).toHaveURL(/elements/);
    
    await page.getByText('Text Box').click();
    await expect(page).toHaveURL(/text-box/);

    await page.locator('.mr-sm-2.form-control').first().fill('Shweta');
    await page.getByPlaceholder('name@example.com').fill('abc@gmail.com');
    await page.getByPlaceholder('Current Address').fill('Pune');
    await page.locator('#permanentAddress').fill('Pune');

    await page.getByRole('button',{name:'submit'}).click();

    await expect(page).toHaveURL('https://demoqa.com/text-box');

    await expect(page.getByText('Elements')).toBeVisible();

});