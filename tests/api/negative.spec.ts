import { test, expect } from '@playwright/test';
import { request } from '@playwright/test';

test('Validate 404 error', async () => {

  const apiContext = await request.newContext();

  const response = await apiContext.get(
    'https://jsonplaceholder.typicode.com/invalidendpoint'
  );

  expect(response.status()).toBe(404);
});