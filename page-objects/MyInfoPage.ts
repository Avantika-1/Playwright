import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyInfoPage extends BasePage {
  private selectors = {
    myInfoNav: 'a[href="/web/index.php/pim/viewMyDetails"]',
    emergencyContactsTab: 'a[href*="viewEmergencyContacts"]',
  };

  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.page.waitForSelector(this.selectors.myInfoNav);
    await this.click(this.selectors.myInfoNav);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async goToEmergencyContacts() {
    await this.click(this.selectors.emergencyContactsTab);
  }
}
