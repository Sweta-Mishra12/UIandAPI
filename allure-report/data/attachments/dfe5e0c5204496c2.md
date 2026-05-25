# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\validation.spec.ts >> Validate invalid login for locked_out_user
- Location: tests\ui\validation.spec.ts:24:7

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/auth/login", waiting until "load"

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
> 8  |     await this.page.goto(path);
     |                     ^ Error: page.goto: Target page, context or browser has been closed
  9  |   }
  10 | 
  11 |   async click(locator: string) {
  12 |     await this.page.locator(locator).click();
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