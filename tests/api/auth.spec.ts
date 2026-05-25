import { test, expect } from '@playwright/test';
import { request } from '@playwright/test';

test('Create post API validation', async () => {

  const apiContext = await request.newContext();

  const response = await apiContext.post(
    'https://jsonplaceholder.typicode.com/posts',
    {

      data: {

        title: 'Playwright',

        body: 'API Testing',

        userId: 1
      }
    }
  );

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.title).toBe('Playwright');
});