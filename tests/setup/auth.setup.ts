import { test as setup } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.getByLabel('Username').fill('tomsmith');
  await page.getByLabel('Password').fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();

  // Wait for the page to reach the logged-in state
  await page.waitForURL('https://the-internet.herokuapp.com/secure');

  // Save cookies and localStorage to a file
  await page.context().storageState({ path: authFile });
});