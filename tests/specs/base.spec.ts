import test from '@playwright/test';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('should navigate to saucedemo and verify user is on the page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  // Navigate to the site
  await loginPage.navigate();
  
  // Verify we're on the correct page
  const isOnPage = await loginPage.isOnLoginPage();
  expect(isOnPage).toBe(true);
  
  // Verify login button is visible
  const isLoginButtonVisible = await loginPage.isLoginButtonVisible();
  expect(isLoginButtonVisible).toBe(true);
});
