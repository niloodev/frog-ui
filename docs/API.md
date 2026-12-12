# API

O contrato público são os exports de `src/index.ts`, as entradas abaixo, as variáveis `--frog-*` semânticas e os atributos `data-accent`. As props de cada componente estão no Storybook, geradas dos tipos. Classes `frog-*` internas (`__elemento`) não são contrato.

| Entrada | Conteúdo |
|---|---|
| `@niloodev/frog-ui` | Componentes e hooks (ESM) |
| `/styles.css` | Tokens e todos os componentes |
| `/tokens.css` | Só tokens, base e utilitários |
| `/css/<componente>.css` | Um componente (`css/button.css`), para usar com `tokens.css` |
| `/fonts.css` | VT323 e Geist Mono (opcional) |
| `/tailwind.css` | Tokens como tema do Tailwind v4 (opcional) |

## Uso

`className="frog-root"` no elemento raiz aplica fundo, fonte, seleção e barra de rolagem.

## Com Tailwind v4

A primeira linha precisa vir antes de tudo: ela põe o frog-ui acima do preflight e abaixo dos utilitários.

```css
@layer theme, base, frog, components, utilities;
@import "tailwindcss";
@import "@niloodev/frog-ui/styles.css";
@import "@niloodev/frog-ui/tailwind.css";
```

`tailwind.css` troca os valores de `rounded-*`, `shadow-*`, `ease-*` e `font-mono` do projeto pelos do frog-ui.

## Com `next/font`

Pule o `fonts.css` e aponte `--frog-font-mono` e `--frog-font-pixel` para as variáveis do `next/font` no elemento raiz.

## O que quebra quem usa

Remover ou renomear export, prop, entrada ou token semântico; mudar valor padrão de prop. Antes da 1.0, isso sobe a versão menor.
