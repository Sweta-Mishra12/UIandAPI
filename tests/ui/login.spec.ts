import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

const users = require('../../fixtures/users.json');

users.forEach((user: any) => {

  test(`Login with ${user.username}`, async ({ page }) => {

    console.log(user);

    const loginPage = new LoginPage(page);

    await loginPage.navigate('auth/login');

    await loginPage.login(
      user.username,
      user.password
    );

    await expect(page).toHaveURL(/dashboard/);
  });
});