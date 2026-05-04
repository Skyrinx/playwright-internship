import { test, expect } from '@playwright/test';

test('Practice Login and Screenshots', async ({ page }) => {
  // 1. Navigate to the practice site
  await page.goto('https://the-internet.herokuapp.com/login');

  // 2. Fill in the Username (Using getByLabel is best practice for accessibility)
  // We use .fill() to type into the input field
  await page.getByLabel('Username').fill('tomsmith');

  // 3. Fill in the Password
  await page.getByLabel('Password').fill('SuperSecretPassword!');

  // 4. Click the Login Button
  // We use getByRole to find the button by its visible text
  await page.getByRole('button', { name: /login/i }).click();

  // 5. Verify success (Assertion)
  // We expect the success message to be visible on the page
  const successMessage = page.locator('#flash');
  await expect(successMessage).toBeVisible();
  await expect(successMessage).toContainText('You logged into a secure area!');

  // 6. Final Day 2 Milestone: Take a screenshot
  // This helps you verify the state of the UI visually
  await page.screenshot({ path: 'day2-success.png' });
  
  console.log('Test completed successfully and screenshot saved!');
});