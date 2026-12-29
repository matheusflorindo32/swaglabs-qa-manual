const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  use: { baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test', locale: 'en-US', screenshot: 'only-on-failure' },
  reporter: [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'capturas/resultado.json' }]],
});
