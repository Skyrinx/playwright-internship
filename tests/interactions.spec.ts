import { test, expect } from '@playwright/test';

// 1. Navigation & URL Verification
test('verify multi-page navigation', async ({ page }) => {
  // Action: Navigate to the site [cite: 36]
  await page.goto('https://playwright.dev/');

  // Click a link to trigger navigation [cite: 36]
  await page.getByRole('link', { name: 'Get started' }).click();

  // Verification: Verify the URL transitioned correctly [cite: 36, 37]
  await expect(page).toHaveURL(/.*intro/); 
});

// 2. Hovering - REINFORCED for Stability
test('interact with hidden hover menus', async ({ page }) => {
  await page.goto('https://github.com/');

  // 1. Hover over the 'Solutions' button to reveal the menu [cite: 39, 47]
  await page.getByRole('button', { name: 'Solutions' }).hover();

  // 2. Define the locator using the HeaderMenu container to avoid strict mode [cite: 92, 112]
  const enterpriseLink = page.locator('.HeaderMenu').getByRole('link', { name: 'Enterprise' });

  // 3. FINAL FIX: Explicitly wait for the sub-menu item to be visible[cite: 125].
  // This prevents "element is not stable" errors common on dynamic sites[cite: 119, 121].
  await enterpriseLink.waitFor({ state: 'visible' }); 
  
  // Assert visibility and perform the click [cite: 39]
  await expect(enterpriseLink).toBeVisible();
  await enterpriseLink.click();
});

// 3. Select & Check (Form Controls)
test('handle dropdowns and checkboxes', async ({ page }) => {
  // Checkbox practice [cite: 42]
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  
  // .check() ensures it's ticked and won't uncheck if already selected [cite: 43, 74]
  await page.getByRole('checkbox').first().check(); 
  await expect(page.getByRole('checkbox').first()).toBeChecked();

  // Dropdown practice [cite: 41, 47]
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.selectOption('#dropdown', '1'); // Selects by value '1' [cite: 41]
  
  // Verify the selection state [cite: 41, 48]
  await expect(page.locator('#dropdown')).toHaveValue('1');
});