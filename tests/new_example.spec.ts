import { test, expect } from '@playwright/test';

test('my first practice test', async ({ page }) => {
  // 1. Go to a website
  await page.goto('https://playwright.dev/');

  // 2. Click a link using a Locator
  await page.getByRole('link', { name: 'Get started' }).click();

  // 3. Use an Assertion to check the result
  await expect(page).toHaveURL(/.*intro/);
});