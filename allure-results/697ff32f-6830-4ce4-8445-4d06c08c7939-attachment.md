# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\validation.spec.ts >> Validate login form errors
- Location: tests\ui\validation.spec.ts:5:5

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

```

```yaml
- img "company-branding"
- heading "Login" [level=5]
- paragraph: "Username : Admin"
- paragraph: "Password : admin123"
- text:  Username
- textbox "Username"
- text: Required  Password
- textbox "Password"
- text: Required
- button "Login"
- paragraph: Forgot your password?
- link:
  - /url: https://www.linkedin.com/company/orangehrm/mycompany/
- link:
  - /url: https://www.facebook.com/OrangeHRM/
- link:
  - /url: https://twitter.com/orangehrm?lang=en
- link:
  - /url: https://www.youtube.com/c/OrangeHRMInc
- paragraph: OrangeHRM OS 5.8
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
- img "orangehrm-logo"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../../src/pages/LoginPage';
  3  | 
  4  | 
  5  | test('Validate login form errors', async ({ page }) => {
  6  | 
  7  |   const loginPage = new LoginPage(page);
  8  | 
  9  |   await loginPage.navigate('auth/login');
  10 | 
  11 |   await loginPage.login('', '');
  12 | 
  13 |   await expect(
  14 |     page.locator(loginPage.errorMessage)
> 15 |   ).toBeVisible();
     |     ^ Error: expect(locator).toBeVisible() failed
  16 | });
```