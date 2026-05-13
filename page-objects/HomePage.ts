import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private selectors = {
    welcomeMessage: '.welcome-message',
    logoutButton: '#logout-button',
  };

  constructor(page: Page) {
    super(page);
  }

  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.selectors.welcomeMessage);
  }

  async logout() {
    await this.click(this.selectors.logoutButton);
  }
}
