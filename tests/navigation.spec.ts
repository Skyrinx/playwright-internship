import { test, expect } from '@playwright/test';

test('verify multi-step navigation', async ({ page }) => {
  // Action: Navigate to the starting page [cite: 342]
  await page.goto('https://playwright.dev/');

  // Click a link to trigger navigation
  await page.getByRole('link', { name: 'Get started' }).click();

  // Verification: Use a regular expression to verify the new URL [cite: 342, 343]
  await expect(page).toHaveURL(/.*intro/); 
});