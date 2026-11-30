import { expect, test } from '@playwright/test';

test('adds Wood Saw to cart and applies the eco-friendly discount', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Search' }).fill('saw');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page.getByText("2 products found for 'saw'")).toBeVisible();
  await page.getByRole('link', { name: /Wood Saw/ }).first().click();
  await expect(page.getByRole('heading', { name: /Wood Saw/ })).toBeVisible();
  await expect(page.getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('1');

  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByRole('menuitem', { name: 'cart' }).click();

  const woodSawRow = page.getByRole('row').filter({ hasText: 'Wood Saw' });
  await expect(woodSawRow).toBeVisible();
  await expect(woodSawRow.locator('[data-test="product-quantity"]')).toHaveValue('1');
  await expect(woodSawRow.locator('[data-test="product-price"]')).toHaveText('$12.18');
  await expect(page.locator('[data-test="cart-subtotal"]')).toHaveText('$12.18');
  await expect(page.locator('[data-test="cart-eco-discount"]')).toHaveText('- $0.61');
  await expect(page.locator('[data-test="cart-total"]')).toHaveText('$11.57');
});
