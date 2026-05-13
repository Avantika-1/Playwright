import { Page } from '@playwright/test';

export class WaitHelper {
  static async waitForPageLoad(page: Page) {
    await page.waitForLoadState('domcontentloaded');
  }

  static async waitForNetworkIdle(page: Page) {
    await page.waitForLoadState('networkidle');
  }

  static async wait(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
