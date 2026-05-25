# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\dashboard.spec.ts >> Validate dashboard navigation for Admin
- Location: tests\ui\dashboard.spec.ts:9:7

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('button.oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button')
    - locator resolved to <button type="submit" data-v-10d463b7="" data-v-0af708be="" class="oxd-button oxd-button--medium oxd-button--main orangehrm-login-button">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action
    - click action done
    - waiting for scheduled navigations to finish

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - generic [ref=e7]:
      - img "company-branding"
    - generic [ref=e8]:
      - heading "Login" [level=5] [ref=e9]
      - generic [ref=e10]:
        - generic [ref=e12]:
          - paragraph [ref=e13]: "Username : Admin"
          - paragraph [ref=e14]: "Password : admin123"
        - generic [ref=e15]:
          - generic [ref=e17]:
            - generic [ref=e18]:
              - generic [ref=e19]: 
              - generic [ref=e20]: Username
            - textbox "Username" [ref=e22]: Admin
          - generic [ref=e24]:
            - generic [ref=e25]:
              - generic [ref=e26]: 
              - generic [ref=e27]: Password
            - textbox "Password" [ref=e29]: admin123
          - button "Login" [active] [ref=e31] [cursor=pointer]
          - paragraph [ref=e33] [cursor=pointer]: Forgot your password?
        - separator [ref=e34]
        - paragraph [ref=e36]: Or login with
        - generic "hameed" [ref=e38] [cursor=pointer]:
          - paragraph [ref=e39]: hameed
      - generic [ref=e40]:
        - generic [ref=e41]:
          - link [ref=e42] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e45] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e48] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e51] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e54]:
          - paragraph [ref=e55]: OrangeHRM OS 5.8
          - paragraph [ref=e56]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e57] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - generic [ref=e58]:
    - img "orangehrm-logo"
```

# Test source

```ts
  1  | import { Page } from '@playwright/test';
  2  | 
  3  | export class BasePage {
  4  | 
  5  |   constructor(protected page: Page) {}
  6  | 
  7  |   async navigate(path: string) {
  8  |     await this.page.goto(path);
  9  |   }
  10 | 
  11 |   async click(locator: string) {
> 12 |     await this.page.locator(locator).click();
     |                                      ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  13 |   }
  14 | 
  15 |   async type(locator: string, value: string) {
  16 |     await this.page.locator(locator).fill(value);
  17 |   }
  18 | 
  19 |   async getText(locator: string) {
  20 |     return await this.page.locator(locator).textContent();
  21 |   }
  22 |   async waitForElement(locator: string) {
  23 |     await this.page.locator(locator).waitFor({
  24 |       state: 'visible'
  25 |     });
  26 |   }
  27 | }
```