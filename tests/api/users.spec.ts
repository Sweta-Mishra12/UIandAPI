import { test, expect } from '@playwright/test';
import { request } from '@playwright/test';

test('Get users API validation', async () => {

  const apiContext = await request.newContext();

  const response = await apiContext.get(
    'https://jsonplaceholder.typicode.com/users'
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.length).toBeGreaterThan(0);

  expect(body[0].id).toBeDefined();
});