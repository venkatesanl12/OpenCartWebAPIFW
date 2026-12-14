import { test, expect } from '@playwright/test';

// Launch Google Chrome in headed mode
test.use({
  channel: 'chrome',
  headless: false,
});

test('OpenCart login and Promise.all validations', async ({ page }) => {
  // 1. Open the login page
  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

  // 2. Enter email and password, then click Login
  await page.locator('#input-email').fill('pwbatchtest@open.com');
  await page.locator('#input-password').fill('pw123');
  await page.getByRole('button', { name: 'Login' }).click();

  // Scoped locators to avoid hidden dropdown links on OpenCart
  const logoutLink = page.locator('#column-right').getByRole('link', { name: 'Logout' });
  const accountLink = page.locator('.breadcrumb').getByRole('link', { name: 'Account', exact: true });

  // 3. Validate all 4 conditions concurrently with Promise.all
  const [logoutisVisible, pageurl, pagetitle, accountlinkvisible] =
    await Promise.all([
      logoutLink.isVisible(),
      page.url(),
      page.title(),
      accountLink.isVisible()
    ]);


  console.log('Logout link is visible:', logoutisVisible);
  console.log('Page URL :', pageurl);
  console.log('Page title :', pagetitle);
  console.log('Account link visible:', accountlinkvisible);

  const results = await Promise.all([
    await expect(logoutLink).toBeVisible(),
    await expect(page).toHaveURL(/route=account\/account/),
    await expect(page).toHaveTitle('My Account'),
    await expect(accountLink).toBeVisible(),
  ]);

  console.log('All validations completed successfully:', results);
});
