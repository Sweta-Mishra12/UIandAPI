import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { DashboardPage } from '../../src/pages/DashBoardPage';

const users = require('../../fixtures/users.json');

users.forEach((user: any) => {

  test(`Validate dashboard navigation for ${user.username}`, async ({ page }) => {

    console.log(user);

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.navigate('auth/login');

    await loginPage.login(
      user.username,
      user.password
    );

    await expect(page).toHaveURL(/dashboard/);

    await expect(
      page.locator(dashboardPage.dashboardTitle)
    ).toContainText('Dashboard');
    await dashboardPage.clickMenu();
  });


});