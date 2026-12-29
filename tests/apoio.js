// A senha nunca fica no código: vem da variável de ambiente SAUCE_PASSWORD.
const senha = process.env.SAUCE_PASSWORD;
async function entrar(page, usuario = 'standard_user') {
  await page.goto('/');
  await page.getByTestId('username').fill(usuario);
  await page.getByTestId('password').fill(senha);
  await page.getByTestId('login-button').click();
}
module.exports = { senha, entrar };
