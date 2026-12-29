# 🛒 SwagLabs Shopping - QA Manual

> Do requisito ao ciclo de testes: processo, histórias e casos para uma loja virtual de demonstração.

**Autor:** Matheus Florindo de Deus · Desafio de projeto DIO · [Loja testada](https://www.saucedemo.com/)

## 📦 Entregas
| # | Documento | Conteúdo |
|---|---|---|
| 1 | [Fluxo de trabalho e ciclo do bug](docs/01-fluxo-de-trabalho-e-ciclo-do-bug.pdf) | Status, responsáveis, severidade, critérios de pronto |
| 2 | [User stories](docs/02-user-stories.pdf) | 2 épicos, 2 histórias, 8 critérios de aceite |
| 3 | [Documentação de testes](docs/03-documentacao-de-testes.pdf) | Plano, mind map, 2 casos passo a passo, 2 em BDD, ciclo |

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

## 🧪 Situação dos testes
| Caso | O que verifica | Situação |
|---|---|---|
| CT01 | Login sem usuário | ✅ Aprovado |
| CT02 | Login sem senha | ✅ Aprovado |
| CT03 | Adicionar ao carrinho | ⏳ Não executado |
| CT04 | Finalizar pedido | ⏳ Não executado |

## 🧭 Método
Scrum, histórias revisadas por INVEST, critérios de aceite, testes funcionais manuais caixa-preta nos níveis de sistema e aceitação. Referências completas em cada PDF.

> ⚠️ Desative a tradução automática do navegador: ela altera o usuário e a senha exibidos na tela de login.
