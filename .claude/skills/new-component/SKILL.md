---
name: new-component
description: Cria ou altera um componente do frog-ui, do tipo ao Storybook, com testes. Usar ao começar qualquer unidade em src/components ("faz o Slider", "adiciona a variante X", "corrige o foco do Y").
---
# Componente novo

## 1. Antes de escrever

1. Está no catálogo de `docs/DOMAIN.md`? Se não, **pare e pergunte**.
2. Já existe algo parecido? Estenda em vez de duplicar.
3. Nível: só props é atom; composição com comportamento é molecule; região da tela é organism.
4. Qual elemento ou padrão nativo resolve? Siga o padrão de teclado da WAI-ARIA APG.
5. Peça com fluxo ou camada nova (abre, arrasta, tem passos): roteiro `shape` da skill `impeccable` antes do código, se instalada.

## 2. Implementação

Copie a forma de `src/components/atoms/Button`.

1. `.types.ts` estendendo as props nativas, com os nomes de `docs/ARCH.md` (Contrato dos componentes).
2. `.test.tsx` com teclado, nome acessível, controlado e não controlado. Camada superior e foco real vão para `e2e/`.
3. `.hook.ts` e view. `"use client"` só onde há hook.
4. Antes do CSS, leia `reference/craft-floor.md` da skill `impeccable`, se instalada. `docs/DESIGN.md` ganha dele.
5. `.styles.css` só com tokens, e a linha em `src/styles/components.css`.
6. `.stories.tsx`: padrão, variações, desabilitado, erro, texto longo e vazio.
7. Barrel da unidade e do nível.

## 3. Registro

`CHANGELOG.md`, e `docs/DESIGN.md` se nasceu token ou receita.

Próximo passo: skill `verify` e, no fim da leva, `design-review`.
