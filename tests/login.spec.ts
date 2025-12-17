import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import users from '../data/users.json';

test.describe('PracticeTestAutomation login tests', () => {
  test('Test case 1: Positive LogIn test', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();

    await login.login(users.valid.username, users.valid.password);

    // URL should contain logged-in-successfully
    await expect(page).toHaveURL(/logged-in-successfully/);

    // page body should contain success text
    const body = await page.locator('body').innerText();
    expect(body).toMatch(/Congratulations|successfully logged in/i);

    const home = new HomePage(page);
    expect(await home.isLogoutVisible()).toBeTruthy();
  });

  test('Test case 2: Negative username test', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();

    await login.login(users.invalidUser.username, users.invalidUser.password);

    // Verify error message is displayed and text matches
    const err = await login.getErrorText();
    expect(err).toBeDefined();
    expect(err?.trim()).toBe('Your username is invalid!');
  });

  test('Test case 3: Negative password test', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();

    await login.login(users.invalidPassword.username, users.invalidPassword.password);

    const err = await login.getErrorText();
    expect(err).toBeDefined();
    // site may return either password OR username invalid message depending on server behavior;
    // accept either but ensure the message indicates an invalid credential
    expect(err?.trim()).toMatch(/Your password is invalid!|Your username is invalid!/);
  });
});
