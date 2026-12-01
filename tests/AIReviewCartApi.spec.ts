
import { test, expect, APIRequestContext } from '@playwright/test';

const API_BASE_URL = 'https://api.practicesoftwaretesting.com';
const WEB_BASE_URL = 'https://practicesoftwaretesting.com';

test.describe('Cart API integration - CRUD flow', () => {
  let productId: string;
  let cartId: string | undefined;

  // Fetch a real product from the application before the test.
  test.beforeAll(async ({ request }) => {
    const productsResponse = await request.get(
      `${API_BASE_URL}/products`,
    );

    expect(
      productsResponse.status(),
      'Products API should return 200',
    ).toBe(200);

    const productsBody = await productsResponse.json();

    // Handle the common API response formats:
    // either an array or an object containing data.
    const products = Array.isArray(productsBody)
      ? productsBody
      : productsBody.data;

    expect(
      Array.isArray(products),
      'Products response should contain a product array',
    ).toBeTruthy();

    expect(products.length).toBeGreaterThan(0);

    // Use the first available product returned by the API.
    const product = products.find(
      (item: { id?: string; in_stock?: boolean }) =>
        item.id && item.in_stock !== false,
    );

    expect(product, 'An available product should exist').toBeTruthy();

    productId = product.id;

    console.log('Dynamically retrieved product ID:', productId);
  });

  test('should create a cart, add a product, retrieve it and delete it', async ({
    request,
  }) => {
    const quantity = 2;

    try {
      // STEP 1: CREATE A CART
      const createCartResponse = await request.post(
        `${API_BASE_URL}/carts`,
        {
          data: {},
        },
      );

      expect(createCartResponse.status()).toBe(201);

      const createdCart = await createCartResponse.json();

      expect(createdCart).toHaveProperty('id');
      expect(createdCart.id).toBeTruthy();

      cartId = createdCart.id;

      console.log('Created cart ID:', cartId);

      // STEP 2: ADD A PRODUCT TO THE CART
      const addProductResponse = await request.post(
        `${API_BASE_URL}/carts/${cartId}`,
        {
          data: {
            product_id: productId,
            quantity,
          },
        },
      );

      expect(addProductResponse.status()).toBe(200);

      const addProductBody = await addProductResponse.json();

      expect(addProductBody).toHaveProperty('result');
      expect(addProductBody.result).toBe('item added or updated');

      // STEP 3: RETRIEVE THE CART
      const getCartResponse = await request.get(
        `${API_BASE_URL}/carts/${cartId}`,
      );

      expect(getCartResponse.status()).toBe(200);

      const cart = await getCartResponse.json();

      // Verify the returned cart belongs to the created cart.
      expect(cart.id).toBe(cartId);

      // Locate the added product in the returned cart items.
      const cartItem = cart.cart_items.find(
        (item: {
          product_id: string;
          quantity: number;
        }) => item.product_id === productId,
      );

      expect(
        cartItem,
        'The dynamically selected product should exist in the cart',
      ).toBeTruthy();

      // Verify the product ID and quantity.
      expect(cartItem.product_id).toBe(productId);
      expect(cartItem.quantity).toBe(quantity);

      console.log('Cart successfully verified:', cart);

    } finally {
      // STEP 4: CLEANUP
      // This runs even when an assertion or request above fails.
      if (cartId) {
        const deleteCartResponse = await request.delete(
          `${API_BASE_URL}/carts/${cartId}`,
        );

        expect(
          deleteCartResponse.status(),
          'Cart cleanup should return 204',
        ).toBe(204);

        console.log('Cart deleted successfully:', cartId);
      }
    }
  });
});
