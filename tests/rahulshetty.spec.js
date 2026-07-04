const { test, expect } = require('@playwright/test');

test('sign in, add iPhone to cart, and checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('#username')).toBeVisible();
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('Learning@830$3mK2');
  await page.locator('#signInBtn').click();

  await page.waitForURL(/shop/);
  const iphoneCard = page.locator('.card').filter({ hasText: /iphone/i }).first();
  await expect(iphoneCard).toBeVisible();

  const addButton = iphoneCard.locator('button').filter({ hasText: /add/i }).first();
  await expect(addButton).toBeEnabled();
  await addButton.click();

  await page.getByText('Checkout', { exact: true }).click();
  await expect(page.locator('tbody')).toBeVisible();
  await expect(page.locator('tbody')).toContainText(/iphone/i);
});
