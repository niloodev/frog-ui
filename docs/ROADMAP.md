# Roadmap

Uma etapa fecha com: `npm run check` e `npm run test:e2e` verdes, validação do usuário no Storybook e no showcase, `/close-stage`, docs atualizadas e commit. Estados: vazio (não começou), `◐` (em andamento), `✅ (validar)` (pronto, esperando o usuário), `✅` (fechada).

| # | Entrega | Critério de aceite | Estado |
|---|---|---|---|
| 0 | Bootstrap: tooling, docs, harness, CI, tokens, Storybook e `Button` | Checks verdes num clone limpo | ✅ (validar) |
| 1 | Grupo Base e visual do showcase | Usuário aprova a direção visual | |
| 2 | Formulários | Tudo por teclado, com rótulo e erro anunciados | |
| 3 | Camadas e retorno | Foco preso e devolvido, Esc e clique fora, testados no navegador | |
| 4 | Navegação e layout | Showcase montado com `AppShell` e `CommandPalette` do pacote | |
| 5 | Dados | `DataTable` com 1.000 linhas fluida; gráficos com alternativa em tabela | |
| 6 | Assinatura retrô | Animações param com movimento reduzido | |
| 7 | Release `v0.1.0` | Instala e roda num projeto Vite e num Next novos | |

A lista de componentes de cada grupo está em `docs/DOMAIN.md`.

## Achados abertos

| Etapa | Achado |
|---|---|
| 7 | Actions do CI por tag, não por SHA: fixar antes do workflow de release |

## Histórico

| Data | Etapa | Vereditos | Pendências |
|---|---|---|---|
