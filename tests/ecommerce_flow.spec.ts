import { test, expect } from '@playwright/test';

/**
 * GOAL: Practice a complete E2E User Journey (Tests 9 & 10).
 * This covers identifying products and cart simulations.
 * These tests fulfill the Week 1 requirement for 8–10 practice files.
 */

test.beforeEach(async ({ page }) => {
    // Navigate to a stable e-commerce practice site
    await page.goto('https://www.saucedemo.com/');
    
    // Quick login to reach the products page
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
});

// 9. Product Search / Identification
test('should identify a specific product from the list', async ({ page }) => {
    const productTitle = page.locator('.inventory_item_name', { hasText: 'Sauce Labs Backpack' });
    
    // REINFORCED WAIT: Ensures the title is visible before clicking.
    // This addresses the stability timeouts seen in Firefox.
    await productTitle.waitFor({ state: 'visible', timeout: 5000 });
    
    await expect(productTitle).toBeVisible();
    await productTitle.click();
    
    // Verification: Ensure the URL updated to the product details page
    await expect(page).toHaveURL(/.*inventory-item/);
});

// 10. "Add to Cart" Simulation
test('should add a product to the cart and verify the badge', async ({ page }) => {
    const addButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    const cartBadge = page.locator('.shopping_cart_badge');

    // REINFORCED WAIT: Explicitly wait for the button to be ready for interaction.
    // This prevents the 'element is not stable' error during the click action.
    await addButton.waitFor({ state: 'visible' });
    await addButton.click();

    // Web-First assertion automatically retries for 5 seconds to verify the badge [cite: 169]
    await expect(cartBadge).toHaveText('1');

    // Go to the cart to verify the item is actually listed
    await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Backpack');
});