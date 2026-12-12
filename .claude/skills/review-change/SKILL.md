---
name: review-change
description: Roda em paralelo os revisores somente leitura do frog-ui e faz a triagem dos achados. Usar depois do ok visual do usuário, normalmente pelo /close-stage ("revisa a mudança").
---
# Revisar a mudança

| Arquivos tocados | Revisor |
|---|---|
| `src/**`, configuração, testes, docs | `quality-reviewer` |
| Componentes, estilos, textos, stories, showcase | `ui-reviewer` (código) e `design-critic` (tela) |
| Hooks, listas, animações, build, qualquer coisa que pese | `performance-reviewer` |
| Dependências, workflows, `package.json`, props que viram URL ou CSS | `security-reviewer` |

Fechamento de etapa: os cinco.

O `design-critic` segue a skill `design-review` (Impeccable, briefing, rodadas e nota mínima). Se ele já aprovou a demanda e nada visível mudou depois, não rode de novo.

1. **Briefing:** os revisores não conhecem a conversa. Diga o objetivo, os arquivos (`git diff main...HEAD --stat`) e o que merece atenção. Não cole código.
2. **Rodar:** todos na mesma mensagem. Agente não registrado na sessão: use um genérico e mande-o ler `.claude/agents/<nome>.md`.
3. **Triagem:** junte duplicados, confirme cada achado no código, corrija os da etapa. Os outros viram linha em "Achados abertos" do `docs/ROADMAP.md`.
4. Skill `verify` de novo e tabela `revisor | severidade | arquivo:linha | achado | o que foi feito`.
