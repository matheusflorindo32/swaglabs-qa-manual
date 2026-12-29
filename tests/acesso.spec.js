const { test, expect } = require('@playwright/test');

test('CT01 - login sem usuário (CA01)', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('error')).toContainText('Username is required');
});

test('CT02 - login sem senha (CA02)', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('error')).toContainText('Password is required');
});

test('CT05 - catálogo não abre sem login (CA09)', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.getByTestId('login-button')).toBeVisible();
  await expect(page.getByTestId('error')).toContainText('when you are logged in');
});
