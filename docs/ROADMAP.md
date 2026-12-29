# Roadmap

Uma etapa fecha com: `npm run check` e `npm run test:e2e` verdes, validação do usuário no Storybook e no showcase, `/close-stage`, docs atualizadas e commit. Estados: vazio (não começou), `◐` (em andamento), `✅ (validar)` (pronto, esperando o usuário), `✅` (fechada).

| # | Entrega | Critério de aceite | Estado |
|---|---|---|---|
| 0 | Bootstrap: tooling, docs, harness, CI, tokens, Storybook e `Button` | Checks verdes num clone limpo | ✅ (validar) |
| 1 | Grupo Base, material tátil e peças antecipadas (decisão #15) | Usuário aprova a "Kitchen sink" no Storybook | ✅ |
| 1.5 | Clone do portfólio em `lab/portfolio`, só com o pacote | Fiel ao design system, com a essência do portfólio (decisão #19); nenhum estilo refeito à mão | ✅ |
| 1.6 | Showcase: vitrine, telas vivas e catálogo com código | Usuário aprova; o catálogo cobre todo componente público; nota mínima 9 do `design-critic` | ✅ (decisão #20) |
| 2 | Formulários | Tudo por teclado, com rótulo e erro anunciados | ✅ (decisão #29) |
| 3 | Camadas e retorno | Foco preso e devolvido, Esc e clique fora, testados no navegador | ✅ (decisão #35) |
| 4 | Navegação e layout | Showcase montado com `AppShell` e `CommandPalette` do pacote | ✅ (decisão #40) |
| 5 | Dados | `DataTable` com 1.000 linhas fluida; gráficos com alternativa em tabela | ✅ (decisão #48) |
| 5.5 | Muita informação | `DataTable virtual` com 100 mil linhas: abre, rola a 60 quadros, ordena e mantém o foco (decisão #50) | ✅ |
| 6 | Assinatura retrô | Animações param com movimento reduzido | ✅ (decisão #54) |
| 7 | Release `v0.1.0` | Instala e roda num projeto Vite e num Next novos | ✅ (decisões #56 e #59) |
| 8 | Pendências do Vee (0.2.0) | Fonte sem salto (CLS abaixo de 0,02), `Terminal` com `maxHeight` e as pendências de acessibilidade e de API (decisão #61) | ✅ |
| 9 | Pendências grandes do Vee (0.3.0) | `ImageCropper` com imagem pronta e compacto, `DataTable` com clique na linha e colunas que encolhem, peça de capa (decisão #63). Tarefa no quadro do autor | ✅ |
| 10 | Pendências do Vee (0.4.0) | As pendências #26 a #34 do Vee e o realce ao arrastar do `ImageCropper` (decisão #64) | ✅ |
| 11 | Pendências do Vee e meia estrela (0.5.0) | As pendências #35 a #49 do Vee, `Rating step={0.5}` e o `drift` com cerca de 10% de um núcleo, contra 70% (decisão #65) | ✅ |

A lista de componentes de cada grupo está em `docs/DOMAIN.md`. As etapas 2 a 6 ficam com o que a etapa 1 não antecipou.

## O que o clone do portfólio ensinou (1.5)

A primeira versão copiava o niloo.dev pixel a pixel; a atual segue o design system (decisão #19). Dele nasceram:

- `Reveal`, `CountUp`, `BootLog`, `ScrollMeter`, `Timeline`, `List`, `InfoRow`, `Topbar` e `WindowDots`.
- Modos novos: `GridBackground drift`, `Card href` e `interactive="slide"`, `SegmentedControl variant="chips"` e `fill="solid"`, `Badge variant`, letra pixel em `Link` e `Avatar`.
- Material plano (`data-material="flat"`) e tom de qualquer cor.

Ficaram no clone, por serem do portfólio: o palco de rolagem (`ScrollStage`) e o sapo 3D. Como importar: `lab/portfolio/MIGRATION.md`.

## Achados abertos

| Etapa | Achado |
|---|---|
| 7 | Passar as camadas, os avisos e a troca de Skip para Start do `BootScreen` num iPhone, num Android, no NVDA e no VoiceOver |
| 10 | Conferir no Firefox e no WebKit que Space na estrela marcada do `Rating clearable` deixa a nota em zero (o e2e só roda no Chromium; lá, o foco vai à primeira estrela e nenhum clique volta a marcar) |
| 11 | Sobra 0,4 KB no orçamento de JS (59,6 de 60 KB): decidir o limite, ou o que enxugar, antes do próximo componente |
| 11 | Showcase: na página do `GridBackground`, a grade do palco se mistura com a do exemplo; na lateral do Changelog, a contagem de componentes novos não tem legenda |

## Histórico

| Data | Etapa | Vereditos | Pendências |
|---|---|---|---|
| 2026-12-12 | 1, 1.5 e 1.6 | design-critic 8,8 (exceção do autor); quality, security, ui e performance: corrigir, e foi corrigido | Nenhuma: as duas escolhas visuais viraram a decisão #23 |
| 2026-12-12 | 2 | design-critic 8,8 em cinco rodadas (ok do autor, decisão #29); performance: aprovado; quality, security e ui: corrigir, e foi corrigido | Os defeitos de formulário estavam no código, não na tela: reset, envio e campo travado agora têm teste em `src/forms.test.tsx` e `e2e/forms.spec.ts` |
| 2026-12-12 | 3 | design-critic 8,3, 8,65 e 8,95 (ok do autor, decisão #35); quality, security, ui e performance: corrigir, e foi corrigido | Não testado em celular nem com leitor de tela de verdade: fazer antes da v0.1.0 |
| 2026-12-12 | 4 | design-critic 8,45, 8,7 e 8,65 (ok do autor, decisão #40); quality, security, ui e performance: corrigir, e foi corrigido | Não testado em celular nem com leitor de tela de verdade: fazer antes da v0.1.0 |
| 2026-12-13 | 5 | design-critic 8,1, 8,1 e 8,1 (ok do autor, decisão #48); security: aprovado; quality, ui e performance: corrigir, e foi corrigido | Três achados de desempenho seguem abertos para a etapa 6, acima |
| 2026-12-13 | 5.5 e changelog | design-critic 7,3 (tabela virtual) e 6,0 (changelog), rodada única com todos os achados corrigidos (decisão #47), ok do autor; security: aprovado; quality, ui e performance: corrigir, e foi corrigido; pr-review: 2 avisos e 3 sugestões, corrigidos | A página de versões só foi vista com versões de mentira: conferir na v0.1.0 |
| 2026-12-13 | 6 | design-critic 6,8, 7,5 e 7,5 em três rodadas com todos os achados corrigidos (decisões #47 e #54), ok do autor; security: aprovado; quality, ui e performance: corrigir, e foi corrigido | A saída do `BootScreen` por `animationend` só se confere no navegador; a máscara do `Terminal` com mil linhas pede um trace |
| 2026-12-13 | 7 | Medições (lateral e `Topbar` sem problema, sombra do `Terminal` refeita), CI por SHA, SEO do showcase (45/100 antes) com páginas prontas, Vercel em `frog-ui.niloo.dev`, `0.1.0` no npm e release no GitHub | Teste em Vite e Next novos e aparelhos ficaram com o autor (decisão #56) |
| 2026-12-13 | 8 | design-critic 8,1 numa rodada com os 15 achados corrigidos (decisão #47), ok do autor; security, quality, ui e performance: corrigir, e foi corrigido | A Silkscreen varia de largura por letra: com a fonte muito atrasada, o cabeçalho ainda anda um pouco |
| 2026-12-14 | 9 | design-critic 7,7 numa rodada com os 18 achados corrigidos (decisão #47), ok do autor; quality, security, ui e performance: corrigir, e foi corrigido; as correções visíveis da revisão passaram por uma rodada curta do critic (8,3, os 8 achados corrigidos) | Realce ao arrastar no `ImageCropper`, em "Achados abertos" |
| 2026-12-14 | 10 | design-critic 8,0 numa rodada com os 17 achados corrigidos (decisão #47), ok do autor; security e performance: aprovado; quality e ui: corrigir, e foi corrigido (Enter não limpa o `Rating`, `flush` só no grupo de botões de janela, `onLine` sem linha fantasma, testes que faltavam); as correções visíveis passaram por uma rodada curta do critic (8,2, os 13 achados corrigidos) | Space no Firefox e no WebKit e o arraste no Tauri, em "Achados abertos" |
| 2026-12-29 | 11 | design-critic 7,9 numa rodada: 16 dos 17 achados corrigidos e um recusado com teste (a área de toque já tinha 44px), ok do autor (decisão #47); movimento e security: aprovado; quality, ui e performance: corrigir, e foi corrigido (rodapé da tabela virtual que cresce, `Rating` que trava sob o ponteiro, `ContextMenu` que reabria sozinho, linha de volta pelo teclado) | Orçamento de JS, em "Achados abertos" |
