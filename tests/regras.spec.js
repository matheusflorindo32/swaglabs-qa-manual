const { test, expect } = require('@playwright/test');
const { senha, entrar } = require('./apoio');
test.skip(!senha, 'Defina SAUCE_PASSWORD');

test('CT06 - login válido abre o catálogo (CA03)', async ({ page }) => {
  await entrar(page);
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  await page.screenshot({ path: 'capturas/CT06-login-valido.png' });
});

test('CT07 - usuário bloqueado não entra (CA04)', async ({ page }) => {
  await entrar(page, 'locked_out_user');
  await expect(page.getByTestId('error')).toContainText('locked out');
  await page.screenshot({ path: 'capturas/CT07-usuario-bloqueado.png' });
});

test('CT08 - campos obrigatórios do pedido (CA07)', async ({ page }) => {
  await entrar(page);
  await page.getByTestId(/^add-to-cart/).first().click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  const erro = page.getByTestId('error');
  await page.getByTestId('continue').click();
  await expect(erro).toContainText('First Name is required');
  await page.getByTestId('firstName').fill('Ana');
  await page.getByTestId('continue').click();
  await expect(erro).toContainText('Last Name is required');
  await page.getByTestId('lastName').fill('Teste');
  await page.getByTestId('continue').click();
  await expect(erro).toContainText('Postal Code is required');
  await page.screenshot({ path: 'capturas/CT08-campos-obrigatorios.png' });
});
