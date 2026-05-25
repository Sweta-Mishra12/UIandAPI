import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

const users = require('../../fixtures/invalidUsers.json');

users.forEach((user: any) => {

  test(`Validate invalid login for ${user.username}`, async ({ page }) => {

    console.log(user);

    const loginPage = new LoginPage(page);

    await loginPage.navigate('auth/login');

    await loginPage.login(
      user.username,
      user.password
    );

    await expect(
      page.locator(loginPage.errorMessage)
    ).toBeVisible();

    await expect(
      page.locator(loginPage.errorMessage)
    ).toContainText('Invalid credentials');
  });
});