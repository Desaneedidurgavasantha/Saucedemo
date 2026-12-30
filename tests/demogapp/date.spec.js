import { test, expect } from '@playwright/test';
test('Date picker', async ({ page }) => {
await page.goto('https://demoqa.com/date-picker');
const d = page.locator('#datePickerMonthYearInput');
await d.fill('12/25/2026');
await d.press('Enter');
await expect(d).toHaveValue('12/25/2026');
await page.waitForTimeout(4000);
});