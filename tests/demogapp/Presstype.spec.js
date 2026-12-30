import { test, expect } from '@playwright/test';
test('Type slowly', async ({ page }) => {
await page.goto('https://demoqa.com/text-box');
const name = page.locator('#userName');
await name.pressSequentially('Playwright', { delay: 150 });
await expect(name).toHaveValue('Playwright');

})