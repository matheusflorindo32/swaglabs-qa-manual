// Mesma verificação em dois perfis: o standard_user é o controle.
// O problem_user é um perfil que a loja oferece, com falhas propositais, para treino de QA.
const { test, expect } = require('@playwright/test');
const { senha, entrar } = require('./apoio');
test.skip(!senha, 'Defina SAUCE_PASSWORD');

const verificacoes = [
  ['BUG-01', 'cada produto tem a sua própria imagem', async (page, foto) => {
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
    await foto();
    const fontes = await page.locator('[data-test="inventory-item"] img').evaluateAll(l => l.map(i => i.getAttribute('src')));
    expect(new Set(fontes).size).toBe(6);
  }],
  ['BUG-02', 'ordenar de Z a A reordena a lista', async (page, foto) => {
    const nomes = page.getByTestId('inventory-item-name');
    const esperado = (await nomes.allInnerTexts()).sort().reverse();
    await page.getByTestId('product-sort-container').selectOption('za');
    await foto();
    await expect(nomes).toHaveText(esperado);
  }],
  ['BUG-03', 'todos os produtos entram no carrinho', async (page, foto) => {
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
    const ids = await page.getByTestId(/^add-to-cart/).evaluateAll(l => l.map(b => b.getAttribute('data-test')));
    for (const id of ids) await page.getByTestId(id).click();
    await foto();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('6');
  }],
  ['BUG-04', 'o sobrenome aceita digitação no pedido', async (page, foto) => {
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill('Ana');
    await page.getByTestId('lastName').pressSequentially('Teste');
    await foto();
    await expect(page.getByTestId('lastName')).toHaveValue('Teste');
    await expect(page.getByTestId('firstName')).toHaveValue('Ana');
  }],
];

for (const usuario of ['standard_user', 'problem_user']) {
  for (const [id, titulo, verificar] of verificacoes) {
    test(`${id} ${usuario}: ${titulo}`, async ({ page }) => {
      // Defeito conhecido: a falha é esperada. Se passar, a execução acusa para revisão.
      test.fail(usuario === 'problem_user', `${id} registrado`);
      await entrar(page, usuario);
      await verificar(page, () => page.screenshot({ path: `capturas/${id}-${usuario}.png` }));
    });
  }
}
