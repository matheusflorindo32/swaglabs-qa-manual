const { test, expect } = require('@playwright/test');

// A senha nunca fica no código: vem da variável de ambiente SAUCE_PASSWORD.
const senha = process.env.SAUCE_PASSWORD;
test.skip(!senha, 'Defina SAUCE_PASSWORD para executar os cenários de compra');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill(senha);
  await page.getByTestId('login-button').click();
});

async function adicionar(page) {
  const item = page.getByTestId('inventory-item').first();
  const preco = await item.getByTestId('inventory-item-price').innerText();
  await item.getByRole('button', { name: /add to cart/i }).click();
  return preco;
}

test('CT03 - adicionar produto ao carrinho (CA05, CA06)', async ({ page }) => {
  const preco = await adicionar(page);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await page.getByTestId('shopping-cart-link').click();
  // espera o carrinho abrir e exige exatamente um item, com o preço do catálogo
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByTestId('inventory-item-price')).toHaveText([preco]);
});

test('CT04 - finalizar pedido (CA08)', async ({ page }) => {
  await adicionar(page);
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('Ana');
  await page.getByTestId('lastName').fill('Teste');
  await page.getByTestId('postalCode').fill('29160000');
  await page.getByTestId('continue').click();
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('complete-header')).toBeVisible();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
});
