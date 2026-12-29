# 🛒 SwagLabs Shopping - QA Manual

> Do requisito ao ciclo de testes: processo, histórias e casos para uma loja virtual de demonstração.

**Autor:** Matheus Florindo de Deus · Desafio de projeto DIO · [Loja testada](https://www.saucedemo.com/)

## 📊 Ciclo 1 em números
| Critérios de aceite | Casos | Aprovados | Não executados | Observações |
|:-:|:-:|:-:|:-:|:-:|
| 9 | 8 | 5 | 3 | 1 |

[![Testes](https://github.com/matheusflorindo32/swaglabs-qa-manual/actions/workflows/testes.yml/badge.svg)](https://github.com/matheusflorindo32/swaglabs-qa-manual/actions/workflows/testes.yml)

## 🔎 Achado
**OBS-01 (baixa):** com a tradução automática do navegador, a mensagem de acesso bloqueado fica cortada. Não verificado sem tradução.

![Mensagem cortada](evidencias/CT05-acesso-sem-login.png)

## 📦 Entregas do desafio
| # | Documento | Conteúdo |
|---|---|---|
| 1 | [Fluxo de trabalho e ciclo do bug](docs/01-fluxo-de-trabalho-e-ciclo-do-bug.pdf) | Status, responsáveis, severidade e critérios de pronto |
| 2 | [User stories](docs/02-user-stories.pdf) | 2 épicos, 3 histórias, 9 critérios de aceite |
| 3 | [Documentação de testes](docs/03-documentacao-de-testes.pdf) | Plano, mind map, passo a passo, BDD, evidências e rastreabilidade |

## 🧭 Rastreabilidade
| Critério | Caso | Situação |
|---|---|---|
| CA01 | CT01 login sem usuário | ✅ Aprovado |
| CA02 | CT02 login sem senha | ✅ Aprovado |
| CA03 | CT06 login válido | ⏳ Não executado |
| CA04 | CT07 usuário bloqueado | ⏳ Não executado |
| CA05, CA06 | CT03 carrinho | ✅ Aprovado (automação) |
| CA07 | CT08 campos obrigatórios | ⏳ Não executado |
| CA08 | CT04 finalizar pedido | ✅ Aprovado (automação) |
| CA09 | CT05 acesso sem login | ✅ Aprovado |

## 🤖 Automação (Playwright)
CT01, CT02 e CT05 rodam a cada envio pelo GitHub Actions. CT03 e CT04 só rodam quando a variável `SAUCE_PASSWORD` está definida (localmente ou como *secret*); sem ela aparecem como ignorados.

```bash
npm ci && npx playwright install chromium
npx playwright test
```

## 🔄 Fluxo das histórias
```mermaid
flowchart LR
  A[Backlog] --> B[A fazer] --> C[Em andamento] --> D[Pronto para QA] --> E[Em teste] --> F[Concluído]
  E -- reprovado --> C
  C <--> G[Bloqueado]
```

## 🐞 Ciclo de vida do defeito
```mermaid
flowchart LR
  N[Novo] --> T[Triagem] --> A[Aberto] --> C[Em correção] --> P[Pronto p/ reteste] --> R[Em reteste] --> F[Fechado]
  T --> X[Rejeitado / Duplicado]
  A --> D[Adiado]
  R -- reaberto --> A
```

## 🧭 Método
Scrum, histórias revisadas por INVEST, critérios de aceite, testes funcionais manuais caixa-preta nos níveis de sistema e aceitação. Referências completas em cada PDF.

> ⚠️ Desative a tradução automática do navegador: ela altera o usuário e a senha exibidos na tela de login.
