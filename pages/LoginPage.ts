import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.page.getByLabel('Username');
    this.passwordInput = this.page.getByLabel('Password');
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });
    this.errorMessage = this.page.locator('text=Your username is invalid!').first();
  }

  async navigate() {
    await this.goto('https://practicetestautomation.com/practice-test-login/');
  }

  async login(user: string, pass: string) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.submitButton.click();
  }

  async getErrorText() {
    const userSel = 'text=Your username is invalid!';
    const passSel = 'text=Your password is invalid!';

    try {
      // wait for either error message to appear (whichever shows first)
      const which = await Promise.race([
        this.page.waitForSelector(userSel, { state: 'visible', timeout: 3000 }).then(() => 'user'),
        this.page.waitForSelector(passSel, { state: 'visible', timeout: 3000 }).then(() => 'pass')
      ]);
      if (which === 'user') return (await this.page.locator(userSel).textContent()) || null;
      if (which === 'pass') return (await this.page.locator(passSel).textContent()) || null;
    } catch (e) {
      // no specific message found in time, try a generic fallback
      const generic = this.page.locator('text=is invalid!').first();
      if (await generic.count()) return await generic.textContent();
    }
    return null;
  }
}
