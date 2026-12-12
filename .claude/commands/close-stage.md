---
description: Fecha a etapa atual do frog-ui depois da validação do usuário - checagens, revisores em paralelo, correções, registro nas docs e commit
argument-hint: "[número da etapa]"
---
Feche a etapa $ARGUMENTS do frog-ui.

**Portão:** só siga se o usuário já validou esta etapa no Storybook ou no showcase, nesta conversa. Se não, pare e peça a validação. Etapa visual também precisa da nota mínima 9 da skill `design-review`, ou do ok do usuário sabendo da nota depois de 3 rodadas.

1. **Checagens:** skill `verify`. Tudo verde antes de seguir.
2. **Revisão:** skill `review-change` com os cinco revisores. Se uma correção mudou algo visível, repita a `design-review` e peça uma nova validação.
3. **Registro:** `docs/ROADMAP.md` (estado, histórico e achados), `docs/DECISIONS.md`, orçamentos medidos em `docs/ARCH.md` e `CHANGELOG.md`.
4. **Commit:** Conventional Commits em inglês, um por mudança lógica, com a linha `Docs:`. Autor é a pessoa, sem assinatura de IA.
5. **Entrega:** skill `pr-review` na branch inteira. **Pare e pergunte** antes do push e da PR. Nunca faça o merge.
6. **Resumo:** vereditos, correções, pendências e a próxima etapa.
