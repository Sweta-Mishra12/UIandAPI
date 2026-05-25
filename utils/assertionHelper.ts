import { expect } from '@playwright/test';

export class AssertionHelper {

  static async verifyText(actual: string, expected: string) {
    expect(actual).toContain(expected);
  }
}