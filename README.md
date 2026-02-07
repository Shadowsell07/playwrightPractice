# Playwright E2E Testing Framework

A professional Playwright testing framework built with TypeScript using the **Page Object Model (POM)** pattern for testing [Sauce Demo](https://www.saucedemo.com/).

## 🎯 What This Framework Demonstrates

- ✅ **Page Object Model Pattern** - Clean separation of test logic and page interactions
- ✅ **TypeScript** - Type-safe test code with excellent IDE support
- ✅ **Best Practices** - Proper test structure with Arrange-Act-Assert pattern
- ✅ **Multiple Test Scenarios** - Navigation, login, and error handling tests
- ✅ **Robust Locators** - Multiple selector strategies for reliability
- ✅ **Error Handling** - Graceful handling of test failures
- ✅ **Professional Configuration** - Proper timeouts, retries, and reporting

## 📁 Project Structure

```
tests/
├── pages/
│   ├── basePage.ts          # Base class for all page objects
│   └── loginPage.ts         # Login page object model
├── utils/
│   └── testData.ts          # Test data and utilities
└── login.spec.ts            # Login test scenarios

playwright.config.ts         # Playwright configuration
package.json                 # Dependencies and scripts
tsconfig.json                # TypeScript settings
.env.example                 # Example environment variables
```

## � Browser Launch Issues? 

If you get an error like "Unable to launch browser" or missing libraries, run:

```bash
bash setup-playwright.sh
```

This installs all required system dependencies. After that:

```bash
npm install
npx playwright install
npm test
```

**Why this happens:** Playwright's browsers (Chromium, Firefox, WebKit) require specific system libraries. Linux environments often don't have them pre-installed.

## �🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
npx playwright install
```

### 2. Run Tests
```bash
npm test
```

### 3. View Results
```bash
npx playwright show-report
```

## 📋 Test Scenarios

### Test 1: Navigation & Page Verification
```
✓ Navigates to the Sauce Demo site
✓ Verifies login page is displayed
✓ Confirms all form elements are visible
✓ Validates page title
```

### Test 2: Successful Login
```
✓ Logs in with valid credentials (standard_user / secret_sauce)
✓ Navigates to inventory page
✓ Confirms no error messages are displayed
```

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run tests in headless mode |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:debug` | Run tests with Playwright Inspector |
| `npm run test:ui` | Run tests with UI mode (interactive) |

## 🏗️ Page Object Model Structure

### BasePage (`tests/pages/basePage.ts`)
Base class inherited by all page objects:
```typescript
- goto()                 // Navigate to base URL
- getPageTitle()         // Get page title
- waitForPageLoad()      // Wait for page to load
```

### LoginPage (`tests/pages/loginPage.ts`)
Page-specific methods:
```typescript
- login(username, password)      // Perform login action
- isLoginPageDisplayed()         // Verify login page
- isUsernameFieldVisible()       // Check username field
- isPasswordFieldVisible()       // Check password field
- isLoginButtonVisible()         // Check login button
- getErrorMessage()              // Get error text
- isErrorMessageVisible()        // Check for errors
```

## 🧪 How to Add New Tests

### 1. Create a New Page Object (if needed)
```typescript
// tests/pages/inventoryPage.ts
import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class InventoryPage extends BasePage {
  readonly productList = this.page.locator('.inventory_list');
  // Add page-specific methods here
}
```

### 2. Write New Tests
```typescript
// tests/inventory.spec.ts
import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/inventoryPage';

test.describe('Inventory Page', () => {
  test('should display products', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.goto();
    await expect(inventoryPage.productList).toBeVisible();
  });
});
```

## 📊 Configuration Details

**playwright.config.ts** includes:
- Test directory: `./tests`
- Base URL: `https://www.saucedemo.com`
- Timeout: 30 seconds per test
- HTML Reports: Generated automatically
- Screenshots: Captured on failures
- Videos: Recorded on failures
- Traces: For debugging

## 🧬 Test Data

Available test users in `tests/utils/testData.ts`:
- **standard_user**: Full access
- **locked_out_user**: Cannot login
- **problem_user**: UI issues
- **performance_glitch_user**: Slow performance

## 📈 Best Practices Implemented

✅ **Locator Strategy**
- Using data-test attributes (most reliable)
- CSS selectors as fallback
- Fallback to text-based selectors

✅ **Wait Strategies**
- `domcontentloaded` - For fast validation
- `networkidle` - For complete load after interactions
- Explicit waits with `.toBeVisible()`

✅ **Test Structure**
- Arrange-Act-Assert pattern
- Clear test descriptions
- Proper setup and teardown

✅ **Error Handling**
- Graceful failure with `.catch()`
- Meaningful assertions
- Proper timeout management

## 🔧 Troubleshooting

### Tests Won't Run
```bash
# Reinstall browsers
npx playwright install

# Install system dependencies (Linux)
sudo npx playwright install-deps
```

### Locator Issues
- Inspect elements in the browser dev tools
- Update selectors in the page object
- Use multiple selector options for robustness

### Flaky Tests
- Increase timeout in `playwright.config.ts`
- Use better wait strategies
- Avoid hard waits (use waitForLoadState)

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging](https://playwright.dev/docs/debug)
- [CI/CD Integration](https://playwright.dev/docs/ci)

## 💡 Interview Tips

This framework demonstrates:
1. Understanding of POM pattern
2. TypeScript proficiency
3. Test automation best practices
4. Professional code structure
5. Proper assertion patterns
6. Error handling and robustness

## 📄 License

MIT
