# API

O contrato público são os exports de `src/index.ts`, as entradas abaixo, as variáveis `--frog-*` semânticas e os atributos `data-accent`. As props de cada componente estão no Storybook, geradas dos tipos. Classes `frog-*` internas (`__elemento`) não são contrato.

| Entrada | Conteúdo |
|---|---|
| `@niloodev/frog-ui` | Componentes, seus tipos de props, a função `toast` e os hooks `useInView` e `useClipboard` (ESM) |
| `/styles.css` | Tokens e todos os componentes |
| `/tokens.css` | Só tokens, base e utilitários |
| `/css/<componente>.css` | Um componente (`css/button.css`), para usar com `tokens.css` |
| `/fonts.css` | VT323, JetBrains Mono e Silkscreen (opcional) |
| `/tailwind.css` | Tokens como tema do Tailwind v4 (opcional) |

## CSS avulso

Peças que dividem estilo pedem mais de um arquivo:

| Componente | Também precisa de |
|---|---|
| `AlertDialog`, `Drawer` | `css/dialog.css` |
| `ContextMenu` | `css/dropdown-menu.css` |
| `DatePicker` | `css/calendar.css` |
| `MultiSelect` | `css/combobox.css` e `css/tag-input.css` |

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

Pule o `fonts.css` e aponte `--frog-font-mono`, `--frog-font-pixel` e `--frog-font-label` para as variáveis do `next/font` no elemento raiz.

## Tema

| Quero | Como |
|---|---|
| Trocar o destaque de um trecho | `data-accent="azure"` (ou `green`, `amber`, `cyan`, `magenta`) |
| Uma cor minha de destaque | `data-accent="custom"` e `--frog-accent` no mesmo elemento |
| Uma cor minha num componente com `tone` | `style={{ "--frog-tone": "#ff8a4c" }}` nele. O texto clareia sozinho se a cor for escura |
| Visual plano, sem teclas nem relevo | `data-material="flat"` no elemento raiz |
| Outras superfícies, textos e raios | As variáveis `--frog-*` semânticas, fora de qualquer `@layer` |

## Avisos

Um `<Toaster />` no app, dentro de `.frog-root`. De qualquer lugar do navegador, `toast("Saved")` ou `toast({ tone, title, description, action, duration })`. Com `action` ou tom `danger`, o aviso fica até alguém fechar; `duration` muda isso. No servidor, `toast` não faz nada. Com um modal aberto, os avisos aparecem dentro dele, senão o navegador não deixa clicar.

## Diálogos

`trigger` recebe o elemento que abre; sem ele, use `open` e `onOpenChange`. `footer` e `children` aceitam uma função que recebe `close`. O foco vai para o primeiro controle, ou para o que tiver `data-autofocus`. Um `<form method="dialog">` também fecha. Para recusar o fechamento, mantenha `open` verdadeiro.

| Prop | Serve para |
|---|---|
| `dismissible={false}` | Tira o X, o Esc e o clique fora. `escapable` devolve só o Esc |
| `finalFocus` | Dizer para onde vai o foco quando quem abriu não existe mais, como um item removido |
| `onConfirm`, no `AlertDialog` | Se devolver uma promessa, o diálogo espera por ela. Nesse tempo, nada fecha |
| `onError`, no `AlertDialog` | Recebe a falha, com o diálogo ainda aberto. Sem ele, a falha segue como erro não tratado |

Uma camada pode envolver outra: `trigger={<Tooltip content="More"><IconButton ... /></Tooltip>}`, ou um `Tooltip` em volta de um `DropdownMenu`. No Next, monte essa combinação num componente com `"use client"`.

## Sapo

`FrogMark` move as pupilas com `--frog-mark-look-x` (-1 a 1) e `--frog-mark-look-y` (0 a 1). Exemplo no `Hero` do showcase.

## Navegadores

Chrome 123, Firefox 128, Safari 18 ou mais novos (cor relativa no CSS). Antes disso, uma cor própria perde o texto legível e o anel de foco. A lista aberta do `Select` e o esmaecer do `CodeBlock` são melhorias: sem suporte, fica o comportamento nativo.

## Valores que vêm de estranhos

O pacote não limpa o que recebe.

| Onde | Risco | Faça |
|---|---|---|
| `--frog-accent`, `--frog-tone`, `width` e `height` do `Skeleton`, qualquer `style` | No servidor, o React escreve o texto como veio: `red;position:fixed;...` vira CSS na página de todos | Aceite só o formato esperado, como `/^#[0-9a-f]{6}$/i` |
| `src` e `href` | A imagem avisa o servidor do dono; o link leva para onde ele quiser | Aceite só endereços seus ou `https:` de origens conhecidas |

## O que quebra quem usa

Remover ou renomear export, prop, entrada ou token semântico; mudar valor padrão de prop. Antes da 1.0, isso sobe a versão menor.
