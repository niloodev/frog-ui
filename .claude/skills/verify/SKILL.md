---
name: verify
description: Roda todas as checagens do frog-ui e confere a consistência do diff, relatando o resultado de cada passo. Usar depois de implementar, antes da validação do usuário, ou quando pedirem "está verde?", "roda as checagens".
---
# Verificar

Rode todos os passos, mesmo se um falhar. **Nunca relate sucesso de um passo que não rodou.**

| Passo | Comando |
|---|---|
| Node | `node -v` igual ao `.nvmrc` |
| Código e pacote | `npm run check` |
| Navegador | `npm run build:storybook`, `npm run build:showcase`, `npm run test:e2e` |
| Detector de design | `node .claude/skills/design-review/scan.mjs`, se algo mudou na tela e o showcase está no ar |

Confira também: comportamento novo tem teste, componente público tem story e export, docs e `CHANGELOG.md` mudaram junto, nenhum arquivo alheio no diff.

Relate em tabela `Passo | Resultado (ok, falhou, não rodou) | Nota`, com o tamanho medido contra o orçamento.

Mudança visual: skill `design-review` (uma rodada detalhada, todos os achados corrigidos), antes de mostrar.

Tudo verde: dê ao usuário uma lista curta do que olhar no Storybook e no showcase. **Pare e espere o ok** antes de `/close-stage`.
