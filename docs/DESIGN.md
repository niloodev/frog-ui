# Design

Fonte: o código do [Vee](https://github.com/niloodev/vee) (`src/core/assets/styles`, `src/shared/components`) e o protótipo `vee-design`. Se divergirem, vale este repositório.

**A ideia:** um terminal amigável. Quase preto azulado, um fósforo só aceso por vez, títulos em pixel e o resto em mono. Textura e brilho são exceção.

## Tokens (`src/styles/tokens`)

Camadas: paleta > semântico > destaque e tons > componente. Componente nunca usa a paleta direto.

| Uso | Tokens `--frog-*` |
|---|---|
| Superfícies, da base ao poço | `surface-app`, `surface-card`, `surface-raised`, `surface-well` |
| Texto | `text-strong`, `text-body`, `text-dim`. `text-faint` é **só decorativo** |
| Bordas | `border`, `border-strong`; `border-control` (3:1) onde a borda é o que mostra o controle |
| Destaque atual | `accent`, `accent-bright`, `-dim`, `-deep`, `-glow`, `-on` |
| Tom do componente | classe `frog-tone-<tom>` define `tone`, `tone-on`, `tone-dim`, `tone-deep`, `tone-glow` |
| Tipo | `font-mono` (tudo), `font-pixel` (títulos, números grandes), `text-xs` a `text-lg`, `pixel-sm` a `pixel-xl` |
| Espaço | `space-1` a `space-9`, base de 4px. Altura de controle: `control-sm`, `-md`, `-lg` |
| Forma | `radius-sm` 3px (controles), `-md` 5px (cartões), `-lg` 8px (janelas), `-full` (pontos e trilhos) |
| Movimento | `dur-fast` 110ms, `-med` 200ms, `-slow` 320ms, `ease-out`. Com movimento reduzido viram ~0 |
| Foco | `focus-ring` em botões, `field-ring` em campos |

- **Destaque:** `data-accent` em qualquer subárvore (`green`, `azure`, `amber`, `cyan`, `magenta`). Cor própria: `data-accent="custom"` + `--frog-accent`.
- `success` é sempre verde e `danger` sempre vermelho, qualquer que seja o destaque.

## Receitas

| Peça | Regra |
|---|---|
| Hover | Sobe um degrau de superfície ou clareia a borda |
| Pressionar | `translateY(1px)`, como uma tecla |
| Cartão | `surface-card`, borda de 1px, sem sombra parado. Só o clicável levanta no hover |
| Brilho | Só em foco, botão primário, item ligado e marca |
| Pixel | VT323 tem um peso só e letras estreitas: corpo grande, entrelinha 1, nunca abaixo de `pixel-sm` em texto que se lê |
| Caixa alta | Só em selo e legenda curta, com `tracking-caps` |

## Acessibilidade (WCAG 2.2 AA)

- Contraste calculado em `src/styles/styles.test.ts` para cada par. Token novo entra lá.
- Tudo por teclado, foco visível, nome acessível. Estado nunca só por cor.
- Animação contínua só com `prefers-reduced-motion: no-preference`.
- As stories incluem texto longo, vazio e valores extremos; o e2e confere 320, 768 e 1280 px.

A validação visual final é sempre do usuário.
