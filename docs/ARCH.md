# Arquitetura

Adaptação do guia do [bootstrap-architecture-atomic](https://github.com/niloodev/bootstrap-architecture-atomic/blob/main/handbook/03-architecture.md) para uma biblioteca de componentes.

## Camadas e regra de dependência

```text
ENTRADA    showcase/, lab/, *.stories.tsx  usam o pacote como um consumidor
COMPONENTES src/components/organisms       regiões da tela
            src/components/molecules       composição com algum comportamento
            src/components/atoms           elemento simples
BASE        src/hooks                      comportamento reutilizado
FOLHA       src/tools, src/styles          helpers genéricos; tokens e CSS global
```

- As dependências só descem. Um átomo pode usar outro átomo, nunca uma molécula.
- O ESLint (`eslint.config.js`, `LAYERS`) garante as camadas, o uso do barrel e que o showcase só importe `@niloodev/frog-ui`.
- `src/index.ts` é o contrato público. O que não sai por ele é interno.

## Anatomia de uma unidade

| Arquivo | Papel | Quando |
|---|---|---|
| `X.tsx` | View: só marcação | sempre |
| `X.hook.ts` | Estado, efeitos e handlers; exporta um `useX` | quando há comportamento |
| `X.types.ts` | Props e tipos | sempre que há props |
| `X.styles.css` | Classes `frog-x`, só com tokens | quando há estilo |
| `X.constants.ts` | Valores fixos e mapas | opcional |
| `X.context.ts` | Contexto do React que a unidade divide com peças irmãs, pelo barrel dela; `src/index.ts` nunca exporta | opcional |
| `X.utils.ts` | Funções puras da unidade | opcional |
| `X.test.tsx` | Testes ao lado da unidade | quando há lógica |
| `X.stories.tsx` | Estados, variações e casos extremos | todo componente público |
| `subcomponents/` | Filhos de X. Peças irmãs podem usar pelo barrel de X; `src/index.ts` nunca exporta | opcional |
| `index.ts` | Única porta de entrada | sempre |

Folha de estilo nova entra em `src/styles/components.css` (um teste cobra isso).

## Contrato dos componentes

- Aceitam as props nativas do elemento, `className` e `ref` como prop.
- `size`: `sm`, `md`, `lg`. `tone`: `accent`, `neutral`, `success`, `warning`, `danger`, `info`, `highlight`. `variant` muda a forma, não a cor.
- Valor editável funciona controlado (`value` + `onValueChange`) e não controlado (`defaultValue`). Campos nativos mantêm também o `onChange` do React.
- No reset do formulário, só o campo não controlado volta ao começo: use o `reset` de `useControllableState`. O que muda a altura no blur passa por `useLateBlur`.
- Handler de quem usa roda junto com o nosso, antes dele: `mergeProps`.
- Ícone é `ReactNode`. Texto fixo da interface é inglês e trocável por prop.
- `"use client"` só no arquivo que usa hook ou evento próprio. O resto precisa renderizar no servidor.

## CSS

- Tudo em `@layer frog.*` (tokens, base, components, utilities). A ordem com o Tailwind está em `docs/API.md`.
- Classes BEM: `frog-bloco__elemento--modificador`. Estado vem de atributo (`aria-*`, `data-*`, `:disabled`), não de classe.
- Nada global fora de `.frog-root`, além das variáveis em `:root`.
- O Stylelint barra cor, fonte, raio e duração soltos.

## Orçamentos

Medidos por `npm run size` no build de produção; o CI falha se passar.

| Meta (gzip) | Alvo | Medido |
|---|---|---|
| Dependências em runtime | 0 | 0 |
| Só o `Button` (JS) | 1,5 KB | 0,7 KB (etapa 3) |
| Todos os componentes (JS) | 60 KB | 52,7 KB (etapa 5.5) |
| `styles.css` | 32 KB | 26,5 KB (etapa 5.5) |

## Definition of Done

- [ ] Pasta por unidade, barrel, view sem comportamento, só tokens
- [ ] Teclado, foco visível, nome acessível e movimento reduzido
- [ ] Testes do comportamento e stories dos estados e casos extremos
- [ ] Exportado em `src/index.ts` e listado em `docs/DOMAIN.md`
- [ ] Docs, decisões e CHANGELOG no mesmo commit
- [ ] `npm run check` e `npm run test:e2e` verdes
- [ ] Mudança visual com a rodada do `design-critic` feita e todos os achados corrigidos, antes do ok do autor

## Tecnologias

| Papel | Escolha |
|---|---|
| Linguagem e UI | TypeScript 6, React 19 |
| Build do pacote | tsdown (um arquivo por módulo) e Lightning CSS |
| Documentação viva | Storybook 11; showcase em Vite 8 |
| Testes | Vitest + Testing Library; Playwright + axe |
| Lint e formato | ESLint, Stylelint, Prettier |
| Pacote | publint, arethetypeswrong, `scripts/check-package.mjs` |
