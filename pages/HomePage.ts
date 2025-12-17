import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly welcomeLocator: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeLocator = this.page.locator('h1');
    this.logoutButton = this.page.getByRole('link', { name: 'Log out' }).first();
  }

  async getWelcomeText() {
    const t = await this.welcomeLocator.textContent();
    return t?.trim();
  }

  async isLogoutVisible() {
    try {
      await this.logoutButton.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch (e) {
      return false;
    }
  }
}
