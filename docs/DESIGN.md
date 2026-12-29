# Design

Fonte: o código do [Vee](https://github.com/niloodev/vee) (`src/core/assets/styles`, `src/shared/components`) e o protótipo `vee-design`. Se divergirem, vale este repositório.

**A ideia:** um terminal amigável. Quase preto azulado, um fósforo só aceso por vez, títulos em pixel e o resto em mono. Textura e brilho são exceção.

## Tokens (`src/styles/tokens`)

Camadas: paleta > semântico > destaque e tons > componente. Componente nunca usa a paleta direto.

| Uso | Tokens `--frog-*` |
|---|---|
| Superfícies | `surface-sunken` (onde se digita), `surface-app`, `surface-card`, `surface-raised`, `surface-well` |
| Texto | `text-strong`, `text-body`, `text-dim`. `text-faint` é **só decorativo** |
| Bordas | `border`, `border-strong`; `border-control` (3:1) onde a borda é o que mostra o controle |
| Destaque atual | `accent`, `accent-bright`, `-dim`, `-deep`, `-glow`, `-on` preenchem. Texto, ícone e foco usam `accent-text` (clareia cor própria escura); o que acende (célula, interruptor ligado) usa `accent-lit` |
| Tom do componente | classe `frog-tone-<tom>` define `tone`, `tone-on`, `tone-dim`, `tone-deep`, `tone-glow`, `tone-text` para texto e `tone-lit` para o que acende |
| Tipo | `font-mono` (JetBrains Mono: tudo que se lê), `font-pixel` (VT323: títulos e números grandes), `font-label` (Silkscreen: selos, rótulos curtos e chamadas). Escalas `text-*`, `label-*` e `pixel-*`. Enquanto as fontes chegam, reservas do mesmo tamanho (`Frog * Fallback` em `fonts.css`), medidas por `node scripts/font-metrics.mjs` |
| Séries | `series-1` a `series-5`, na ordem que melhor se separa para daltônicos |
| Espaço | `space-1` a `space-9`, base de 4px. Altura de controle: `control-sm`, `-md`, `-lg`. `field-gap` (7px, exceção à base desde a etapa 1) entre o rótulo e o controle (`Field`, `RadioGroup`, `Rating showLabel`) |
| Forma | `radius-sm` 3px (controles), `-md` 5px (cartões), `-lg` 8px (janelas), `-full` (pontos e trilhos) |
| Movimento | `dur-fast` 110ms, `-med` 200ms, `-slow` 320ms, `ease-out`. Com movimento reduzido viram ~0 |
| Foco | `outline: var(--frog-focus-ring)`, com `outline-offset`. Campo: halo `accent-glow`, e `danger-glow` com erro |

- **Destaque:** `data-accent` em qualquer subárvore (`green`, `azure`, `amber`, `cyan`, `magenta`). Cor própria: `data-accent="custom"` + `--frog-accent`.
- `success` é sempre verde e `danger` sempre vermelho, qualquer que seja o destaque.

## Material (`tokens/material.css`)

| Material | Como se faz | Onde |
|---|---|---|
| Tecla | `key-light` em cima e uma base sólida de `key-depth` embaixo, só desenhada (sombra), fora do layout: todo controle alinha pela face. Ao pressionar, desce 2px | Botões, Select, Kbd, botão deslizante |
| Poço | `surface-sunken` + `well-shade` | Campos, trilhos, SegmentedControl |
| Painel | `panel-sheen` sobre `surface-card` + `panel-edge` | Card, Window, StatTile |
| LED | Ponto com `led` | Badge, StatusDot, Tag, linha da DataTable |
| Fósforo | Brilho na cor do destaque | Título de abertura, segmentos acesos, item ativo |
| Tela | `scanlines` | Avatar, Cover, PosterCard, Terminal, Skeleton |

`data-material="flat"` zera teclas, poços e painéis, para quem prefere tudo plano. Componente novo usa os tokens de material, nunca a sombra direto, ou o modo plano quebra.

## Receitas

| Peça | Regra |
|---|---|
| Hover | Sobe um degrau de superfície ou clareia a borda |
| Cartão | `surface-card`, borda de 1px, sem sombra parado. Só o clicável levanta no hover |
| Brilho | Só em foco, botão primário, item ligado e marca |
| Entrada em cena | `Reveal`: `crt` para painéis, `glitch` para títulos, `rise` para a abertura. Uma vez, e nunca em tudo |
| Pixel | VT323 tem um peso só e letras estreitas: corpo grande, entrelinha 1, nunca abaixo de `pixel-sm` em texto que se lê |
| Silkscreen | Uma a três palavras, caixa alta, `tracking-caps`. Nunca em frase |
| Lista que abre | `surface-raised`, `border-strong`, `radius-md`, base de `key-depth` e `shadow-lg`. O item com o foco (no menu) ou ativo (na lista de opções) usa `surface-well` e o anel `focus-ring` por dentro, como na `NavList`; no menu, o anel só aparece com o teclado e é vermelho no item de perigo; o escolhido, `accent-deep` e o visto. Classe `frog-popup` para a entrada |
| Modal | `<dialog>` com a classe `frog-modal`: painel com o fio do fósforo na borda de onde nasce, título em pixel, rodapé em `surface-raised`. Fundo em `overlay` com scanlines |
| Abertura | `BootScreen` no lugar do app, só na primeira visita: `Logo size="xl"` com fósforo, log curto e um botão. Pular e entrar no mesmo lugar, dica de tecla só onde a tecla funciona, e nada se mexe com movimento reduzido |
| Janela sem moldura | `flush` na `Titlebar` e na `Topbar` (`titlebarProps` da `Window`, `topbarProps` do `AppShell`): só o último grupo do fim encosta na borda e enche a altura, com botões retos, sem base de tecla, foco por dentro, hover um degrau acima e o último (fechar) em `danger`. O clique no vazio e no título chega à barra, para a região de arraste |
| Moldura | `AppShell`: barra em cima, lateral ao lado ou na gaveta, página e rodapé. Lateral `panel` em app, `plain` em página de texto |
| Paleta de comandos | Campo grande em poço, grupos em Silkscreen, linha atual em `accent-deep`. Teclas no rodapé só com mouse e teclado |
| Tabela de dados | Com `virtual`, linhas de altura igual e texto cortado com reticências. Cabeçalho em Silkscreen sobre `surface-raised`, preso no topo. Linha escolhida em `accent-deep`. Número à direita, com algarismos da mesma largura. Linha que abre: traço de 1px em `border-strong` sob o nome, que vira 2px em `accent-text` no hover (no foco fica só o anel); cor da linha num LED quadrado antes do nome, com o lugar guardado nas linhas sem cor |
| Capa | `Cover`: tela com scanlines no tom, iniciais em pixel com fósforo. Sozinha na página, `glow` acende por fora com sombra que desce, nunca halo parado. Como o hover do `PosterCard`, o brilho fica no material plano |
| Gráfico | Grade de 1px, linha de 2px com brilho, barras em células acesas de 4px. Uma série usa o destaque; várias, a ordem `series-1` a `-5`. Texto nunca na cor da série, e tabela sempre junto |
| Recorte de imagem | Janela com cantos de visor no destaque, o resto da foto escurecido atrás, terços só enquanto se move |
| Menu | Item com uma coluna só à esquerda (ícone ou visto). Perigo em vermelho, no fim, depois de uma linha. Sem espaço acima nem abaixo, desliza até caber |
| Submenu | Ao lado do item, com a mesma folha do menu e a seta à direita. O item aberto fica em `surface-well`, com o nome e a seta no destaque. Abre com o ponteiro parado e espera enquanto ele segue na direção do submenu. Vira para a esquerda sem espaço, e os de dentro seguem o mesmo lado. Sem espaço em nenhum, cobre o menu como uma folha nova, com a linha de volta no topo |
| Grade que anda | `GridBackground drift`: passos de 1px, 15 por segundo, e a máscara parada. Nada de máscara que se move: cada quadro refaz a tela |
| Aviso | Curto, um por assunto. Com `action` para desfazer, em vez de pergunta, quando dá para voltar atrás |
| Desenho em pixel | Mapas de caracteres com `tracePixels`: luz em cima à esquerda, sombra embaixo à direita |

## Acessibilidade (WCAG 2.2 AA)

- Contraste calculado em `src/styles/styles.test.ts` para cada par. Token novo entra lá. Cor própria (`accent-text`, `tone-text`, `accent-on`) só o navegador calcula: quem confere é o axe em `e2e/showcase.spec.ts`.
- Alto contraste do Windows: foco e item escolhido têm `outline` transparente ou regra `forced-colors`.
- Tudo por teclado, foco visível, nome acessível. Estado nunca só por cor.
- Animação contínua só com `prefers-reduced-motion: no-preference`.
- As stories incluem texto longo, vazio e valores extremos; o e2e confere 320, 768 e 1280 px.

A validação visual final é sempre do usuário. Antes dela, toda leva passa pela skill `design-review`: nota mínima 9 do `design-critic`.
