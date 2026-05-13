import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class EmergencyContactsPage extends BasePage {
  private selectors = {
    addButton: '.orangehrm-action-header button.oxd-button--text',
    nameInput: '.oxd-form .oxd-form-row:first-child .oxd-grid-item:nth-child(1) input',
    relationshipInput: '.oxd-form .oxd-form-row:first-child .oxd-grid-item:nth-child(2) input',
    homeTelInput: '.oxd-form .oxd-form-row:nth-child(2) .oxd-grid-item:nth-child(1) input',
    mobileInput: '.oxd-form .oxd-form-row:nth-child(2) .oxd-grid-item:nth-child(2) input',
    saveButton: 'button[type="submit"].oxd-button--secondary',
    tableBody: '.oxd-table-body',
  };

  constructor(page: Page) {
    super(page);
  }

  async clickAdd() {
    await this.click(this.selectors.addButton);
  }

  async fillContactForm(name: string, relationship: string, homeTel: string, mobile: string) {
    await this.fill(this.selectors.nameInput, name);
    await this.fill(this.selectors.relationshipInput, relationship);
    await this.fill(this.selectors.homeTelInput, homeTel);
    await this.fill(this.selectors.mobileInput, mobile);
  }

  async save() {
    await this.click(this.selectors.saveButton);
  }

  async verifyContactExists(name: string) {
    await this.waitForSelector(this.selectors.tableBody);
    await expect(this.page.locator(this.selectors.tableBody).first()).toContainText(name);
  }
}
