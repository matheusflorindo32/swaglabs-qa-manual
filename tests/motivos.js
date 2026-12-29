// Imprime o motivo de cada falha esperada, para conferir que falhou pela razão certa.
const r = require('../capturas/resultado.json');
const ver = s => {
  (s.specs || []).forEach(sp => sp.tests.forEach(t => t.results.forEach(x => {
    if (x.error) console.log('MOTIVO', sp.title, '|', x.error.message.replace(/\u001b\[[0-9;]*m/g, '').split('\n').filter(Boolean).slice(0, 7).join(' / '));
  })));
  (s.suites || []).forEach(ver);
};
r.suites.forEach(ver);
