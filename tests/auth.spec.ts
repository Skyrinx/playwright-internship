// tests/auth.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'; 

test('user can log in successfully', async ({ page }) => {
  const loginPage = new LoginPage(page); 

  // 1. Navigate to the site
  await page.goto('https://the-internet.herokuapp.com/login');

  // 2. Use the POM method instead of raw locators
  // This one line replaces all the individual fill and click commands
  await loginPage.login('tomsmith', 'SuperSecretPassword!'); 

  // 3. Assertion: Verify login worked (Web-First Assertion)
  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});