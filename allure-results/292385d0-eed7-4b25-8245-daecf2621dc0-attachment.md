# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: integration\user-sync.spec.ts >> UI + API integration flow
- Location: tests\integration\user-sync.spec.ts:5:5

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