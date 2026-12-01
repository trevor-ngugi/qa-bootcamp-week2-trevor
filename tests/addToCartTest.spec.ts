import { test, expect } from '@playwright/test';

test('C4  add to a cart', async ({ request }) => {

  const baseURL = 'https://api.practicesoftwaretesting.com';

  // Test data
  const productId = '01M8K53HEKYPPBWX6Q99PAAXN1';
  const quantity = 2;

  let cartId: string | undefined;

  try {
    

    // 1. Create a cart
    const createCartResponse = await request.post(
      `${baseURL}/carts`
    );

    expect(createCartResponse.status()).toBe(201);

    const cart = await createCartResponse.json();
    const cartId = cart.id;

    expect(cartId).toBeTruthy();

    // 2. Add a product to the cart
    const addProductResponse = await request.post(
      `${baseURL}/carts/${cartId}`,
      {
        data: {
          product_id: productId,
          quantity: quantity,
        },
      }
    );

    expect(addProductResponse.status()).toBe(200);

    // 3. Retrieve the cart
    const getCartResponse = await request.get(
      `${baseURL}/carts/${cartId}`
    );

    expect(getCartResponse.status()).toBe(200);

    const cartDetails = await getCartResponse.json();
    expect(cartDetails.cart_items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          product_id: productId,
          quantity: quantity,
        }),
      ])
    );
    // 4. Verify product and quantity
    const addedItem = cartDetails.cart_items.find(
      (item: { product_id: string }) =>
        item.product_id === productId
    );

    expect(addedItem).toBeTruthy();
    expect(addedItem.quantity).toBe(quantity);

    // TODO: Assert that the cart contains the product
    // and the correct quantity.
  } finally {
    // 5. Clean up created cart
    if (cartId) {
      const deleteResponse = await request.delete(
        `${baseURL}/carts/${cartId}`
      );

      expect(deleteResponse.status()).toBe(204);
    }


  }

});

//new file to be added in week 3 content





