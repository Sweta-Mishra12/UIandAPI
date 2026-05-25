import { test, expect } from '@playwright/test';
import { request } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

test('UI + API integration flow', async ({ page }) => {

  const apiContext = await request.newContext();

  const response = await apiContext.get(
    'https://jsonplaceholder.typicode.com/users'
  );

  expect(response.status()).toBe(200);

  const users = await response.json();

  expect(users.length).toBeGreaterThan(0);

  const loginPage = new LoginPage(page);

  await loginPage.navigate('auth/login');

  await loginPage.login(
    'Admin',
    'admin123'
  );

  await expect(page).toHaveURL(/dashboard/);
});