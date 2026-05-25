# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\dashboard.spec.ts >> Validate dashboard navigation
- Location: tests\ui\dashboard.spec.ts:6:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h6')
Expected substring: "OrangeHRM"
Received string:    "Dashboard"
Timeout: 10000ms

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('h6')
    17 × locator resolved to <h6 data-v-7b563373="" data-v-c286b6e5="" class="oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module">Dashboard</h6>
       - unexpected value "Dashboard"

```

```yaml
- heading "Dashboard" [level=6]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../../src/pages/LoginPage';
  3  | import { DashboardPage } from '../../src/pages/DashBoardPage';
  4  | 
  5  | 
  6  | test('Validate dashboard navigation', async ({ page }) => {
  7  | 
  8  |   const loginPage = new LoginPage(page);
  9  |   const dashboardPage = new DashboardPage(page);
  10 | 
  11 |   await loginPage.navigate('auth/login');
  12 | 
  13 |   await loginPage.login(
  14 |     'Admin',
  15 |     'admin123'
  16 |   );
  17 | 
  18 |   await expect(
  19 |     page.locator(dashboardPage.dashboardTitle)
> 20 |   ).toContainText('OrangeHRM');
     |     ^ Error: expect(locator).toContainText(expected) failed
  21 | });
```