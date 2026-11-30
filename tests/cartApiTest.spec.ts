import { test, expect } from '@playwright/test';

test('shopper can view products, create a cart, add a product, view and delete the cart', async ({ playwright }) => {
  // API context holds the base URL, so requests below use relative paths only.
  const api = await playwright.request.newContext({
    baseURL: process.env.BASE_URL ?? 'https://api.practicesoftwaretesting.com',
  });

  // Local to this test: nothing is shared with any other test.
  let cartId: string | undefined;
  const quantity = 7;

  try {
    // 1. View products and pick the first one
    const products = await api.get('/products');
    expect(products.status()).toBe(200);
    const productsBody = await products.json();
    expect(productsBody.data.length).toBeGreaterThan(0);
    const productId = productsBody.data[0].id;

    // 2. Create a fresh cart
    const create = await api.post('/carts');
    expect(create.status()).toBe(201);
    cartId = (await create.json()).id;
    expect(cartId).toBeTruthy();

    // 3. Add the product to the cart
    const add = await api.post(`/carts/${cartId}`, {
      data: { product_id: productId, quantity },
    });
    expect(add.status()).toBe(200);

    // 4. View the cart with the product in it
    const view = await api.get(`/carts/${cartId}`);
    expect(view.status()).toBe(200);
    expect(await view.json()).toMatchObject({
      cart_items: [expect.objectContaining({ product_id: productId, quantity })],
    });

    // 5. Delete the cart and confirm it is gone
    const del = await api.delete(`/carts/${cartId}`);
    expect(del.status()).toBe(204);
    const deletedId = cartId;
    cartId = undefined; // deleted as part of the test, nothing left to clean up

    const gone = await api.get(`/carts/${deletedId}`);
    expect(gone.status()).toBe(404);
  } finally {
    // Runs on any failure above, so a half-finished test never leaves a cart behind.
    if (cartId) {
      await api.delete(`/carts/${cartId}`);
    }
    await api.dispose();
  }
});
