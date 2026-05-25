# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\validation.spec.ts >> Validate invalid login for locked_out_user
- Location: tests\ui\validation.spec.ts:8:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('p.oxd-text.oxd-text--p.oxd-alert-content-text')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('p.oxd-text.oxd-text--p.oxd-alert-content-text')
    - waiting for" https://opensource-demo.orangehrmlive.com/web/auth/validate" navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/auth/login"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../../src/pages/LoginPage';
  3  | 
  4  | const users = require('../../fixtures/invalidUsers.json');
  5  | 
  6  | users.forEach((user: any) => {
  7  | 
  8  |   test(`Validate invalid login for ${user.username}`, async ({ page }) => {
  9  | 
  10 |     console.log(user);
  11 | 
  12 |     const loginPage = new LoginPage(page);
  13 | 
  14 |     await loginPage.navigate('auth/login');
  15 | 
  16 |     await loginPage.login(
  17 |       user.username,
  18 |       user.password
  19 |     );
  20 | 
  21 |     await expect(
  22 |       page.locator(loginPage.errorMessage)
> 23 |     ).toBeVisible();
     |       ^ Error: expect(locator).toBeVisible() failed
  24 | 
  25 |     await expect(
  26 |       page.locator(loginPage.errorMessage)
  27 |     ).toContainText('Invalid credentials');
  28 |   });
  29 | });
```