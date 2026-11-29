import { test, expect } from '@playwright/test';

test('create cart', async ({ request }) => {

  const response= await request.post('https://api.practicesoftwaretesting.com/carts')

  console.log('Status:', response.status());
  console.log('Response:', await response.text());
  //create cart response
  expect(response.status()).toBe(201);
  
  const responseData = await response.json();

  const productId = '01M8J9MZQN86Z6FZ1K17QVVS9E';
  const quantity = 2;

  const addProductResponse = await request.post(`https://api.practicesoftwaretesting.com/carts/${responseData.id}`, {
    data: {
      product_id: productId,
      quantity: quantity
    }
  });

  expect(addProductResponse.status()).toBe(200);

  const addProductData = await addProductResponse.json();

  // Verify the response fields
  expect(addProductData).toHaveProperty('result');
  expect(addProductData.result).toBe('item added or updated');

  
  const cartId=responseData.id;
  const deleteResponse = await request.delete(`https://api.practicesoftwaretesting.com/carts/${cartId}`);
  expect(deleteResponse.status()).toBe(204);
  
  //const responseObject=await response.json()
  //console.log(responseObject)
  //HTTP status to be 100
  //expect(response.status()).toBe(200)
  //data field should have an ID
  //expect(responseObject.data).toHaveId
});

test('non existence cart id', async ({ request }) => {

  const response= await request.get('https://api.practicesoftwaretesting.com/carts/1234')

  console.log('Status:', response.status());
  console.log('Response:', await response.text());

  expect(response.status()).toBe(404);
  
  
  
  
});