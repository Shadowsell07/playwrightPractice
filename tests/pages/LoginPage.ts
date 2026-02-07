import { Page, Locator } from '@playwright/test';

export class LoginPage {
  page: Page;
  loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginButton = page.locator('input[type="submit"]');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async isOnLoginPage(): Promise<boolean> {
    return this.page.url().includes('saucedemo.com');
  }

  async isLoginButtonVisible(): Promise<boolean> {
    return this.loginButton.isVisible();
  }
}
