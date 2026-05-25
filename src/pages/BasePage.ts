import { Page } from '@playwright/test';

export class BasePage {

  constructor(protected page: Page) {}

  async navigate(path: string) {
    await this.page.goto(path);
  }

  async click(locator: string) {
    await this.page.locator(locator).click();
  }

  async type(locator: string, value: string) {
    await this.page.locator(locator).fill(value);
  }

  async getText(locator: string) {
    return await this.page.locator(locator).textContent();
  }
  async waitForElement(locator: string) {
    await this.page.locator(locator).waitFor({
      state: 'visible'
    });
  }
}