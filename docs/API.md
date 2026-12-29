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
| `ImageCropper` | `css/field.css`, `css/file-upload.css`, `css/slider.css`, `css/button.css` e `css/spinner.css`; com `size="sm"` ou `aspect` abaixo de 0,84, também `css/icon-button.css` e `css/tooltip.css` |
| `PosterCard` | `css/cover.css` |
| `ColorPicker` | `css/field.css`, `css/input.css`, `css/icon-button.css` e, com cores nomeadas, `css/tooltip.css` |
| `SegmentedControl` com itens `iconOnly` | `css/tooltip.css` |
| `LineChart` | `css/button.css` |
| `BarChart`, `DonutChart` | `css/line-chart.css` e `css/button.css` |
| `DataTable` | `css/checkbox.css`, `css/pagination.css`, `css/skeleton.css` e `css/button.css` |
| `Breadcrumb` | `css/dropdown-menu.css` e `css/icon-button.css` |
| `UserMenu` | `css/dropdown-menu.css` e `css/avatar.css` |
| `Sidebar`, `NavList` com `iconsOnly` | `css/nav-list.css` e `css/tooltip.css` |
| `AppShell` | `css/topbar.css`, `css/dialog.css`, `css/drawer.css` e `css/icon-button.css` |
| `CommandPalette` | `css/dialog.css`, `css/icon-button.css` e `css/kbd.css` |
| `Window` | `css/titlebar.css` e `css/window-dots.css` |
| `Titlebar`, `Topbar` | `css/window-dots.css` |
| `Terminal` | `css/terminal-prompt.css` |
| `BootScreen` | `css/boot-log.css`, `css/button.css` e `css/kbd.css` |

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

## Moldura do app

`AppShell` desenha a barra, o `<main>` e o rodapé (que fica embaixo da página, ao lado da lateral): não ponha outro `<main>` dentro. O mesmo `sidebar` fica ao lado a partir de 60rem e, abaixo disso, numa gaveta que fecha quando alguém escolhe um lugar. Como ele aparece nos dois lugares, guarde fora dele o estado que precisa durar, como uma busca. Na gaveta, a `Sidebar` mostra sempre os nomes. A `CommandPalette` mora fora da lateral, como em `actions`: dentro dela, some junto em tela estreita.

A barra é fixa. Para ela não cobrir o que recebe o foco, ponha `scroll-padding-top: 3.5rem` no `html`.

| Variável | Serve para |
|---|---|
| `--frog-shell-width` | Largura máxima da página com a lateral |
| `--frog-sidebar-width` | Largura da lateral aberta |
| `--frog-container-width`, `--frog-container-gutter` | Largura máxima do `Container` de tamanho `lg` (o padrão), e o respiro de todos |

`CommandPalette` abre com Ctrl K ou Command K (`hotkey` troca a letra, `null` desliga). `shortcut` só desenha as teclas: quem escuta é você. Acha por começo do nome, começo de palavra (`men` acha `DropdownMenu`), meio da palavra e por fim `keywords` e grupo, sem ligar para acentos. Se nada bate, aceita letras puladas, a partir de três. Só os primeiros 200 caracteres contam. `searchOnly` deixa um item fora da lista até alguém procurar por ele.

## Imagens e cores

`ImageCropper` desenha o recorte num arquivo novo: o resultado não leva localização nem dados da câmera, e um SVG vira pixels. O campo nativo guarda o recorte, então um formulário comum já envia a imagem certa. `Adjust` recorta de novo também o `src` que veio pronto: `data:` e `blob:` sempre, outro endereço só com CORS (sem ele, o campo avisa). A área vazia segue `aspect` (com teto de altura), `size="sm"` serve para avatar e ícone, e `actions` põe uma ação a mais na barra e sob a área vazia.

`ColorPicker` só avisa cores inteiras, sempre como `#rrggbb`. O conta-gotas aparece onde o navegador tem (`EyeDropper`, hoje no Chrome e no Edge).

## Tabela e gráficos

| Quero | Como |
|---|---|
| Ordenar no servidor | `sorted` com `sort` e `onSortChange` |
| Muitas linhas | `pageSize`, ou `maxHeight` para rolar dentro. Com `columns` fora do render ou em `useMemo`: um array novo redesenha todas |
| Dezenas de milhares de linhas | `virtual`: só as linhas à vista são desenhadas (até 100 mil testadas). Toda linha tem a mesma altura e texto longo é cortado. As colunas têm um piso (o nome até 12rem, colunas alinhadas à direita 7rem, o resto 9rem, ou o seu `width`); abaixo dele a tabela rola para o lado. O rodapé diz que linhas estão à vista, ordenar volta ao topo, e a linha com o foco fica desenhada enquanto se rola. Acima de umas 400 mil linhas, use páginas: o navegador para de crescer a página |
| Uma cor para cada série | `tone`. Sem ele, a ordem é fixa: verde, magenta, âmbar, azul e vermelho (`--frog-series-1` a `-5`) |
| Mais de cinco séries | Junte as menores ou divida em gráficos: a sexta repetiria a primeira cor |
| Uma linha que não parte do zero | `min` no `LineChart`. Barras partem sempre do zero |
| Coluna com texto longo | `overflow` na coluna: `truncate` corta com reticências (o `value` inteiro no `title`) e fica com o espaço que sobra; `wrap` quebra a linha. O `width` vira o piso. Na `virtual`, sempre corta |
| Abrir a linha pelo clique | `onRowOpen` (botão) ou `rowHref` (link, abre em outra aba). A célula que nomeia a linha vira esse alvo, a única parada de Tab da linha; a caixa de seleção e os controles das outras células seguem com o próprio clique |
| Uma cor por linha | `rowTone` ou `rowColor` acendem um ponto antes do nome. Diga o mesmo em texto numa célula |

Tabela e gráficos recebem funções (`rowId`, `render`, `formatValue`): no Next, monte-os num componente com `"use client"`.

Todo gráfico leva os mesmos números numa tabela, lida pelo leitor de tela e à mostra no botão "Show as a table". As setas leem cada ponto, e no toque a leitura fica até tocar fora.

Na `DataTable`, marcar a página oferece "Select all" das outras. `ImageCropper` cancela com Esc.

## Sapo

`FrogMark` move as pupilas com `--frog-mark-look-x` (-1 a 1) e `--frog-mark-look-y` (0 a 1). Exemplo no `Hero` do showcase.

## Navegadores

Chrome 123, Firefox 128, Safari 18 ou mais novos (cor relativa no CSS). Antes disso, uma cor própria perde o texto legível e o anel de foco. A lista aberta do `Select` e o esmaecer do `CodeBlock` são melhorias: sem suporte, fica o comportamento nativo.

## Valores que vêm de estranhos

O pacote não limpa o que recebe.

| Onde | Risco | Faça |
|---|---|---|
| `--frog-accent`, `--frog-tone`, `width` e `height` do `Skeleton`, `min` do `Grid`, `width` das colunas, `maxHeight` e `rowColor` da `DataTable`, `maxHeight` do `Terminal`, `color` do `Cover`, do `PosterCard` e do `FeaturedCard`, `height` dos gráficos, qualquer `style` | No servidor, o React escreve o texto como veio: `red;position:fixed;...` vira CSS na página de todos | Aceite só o formato esperado, como `/^#[0-9a-f]{6}$/i` |
| `src`, `href` e `rowHref` | A imagem avisa o servidor do dono; o link leva para onde ele quiser | Aceite só endereços seus ou `https:` de origens conhecidas |
| `data-*` lido do alvo do `ContextMenu` | HTML de estranhos dentro da área pode trazer o id de outro item | Procure o id nos seus dados, confira a permissão no servidor e tire `data-*` do HTML que não é seu |

## O que quebra quem usa

Remover ou renomear export, prop, entrada ou token semântico; mudar valor padrão de prop. Antes da 1.0, isso sobe a versão menor.
