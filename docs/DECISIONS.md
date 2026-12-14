# Decisões

Só se acrescenta: para mudar uma decisão, crie outra linha que substitui a antiga. Cite como "decisão #N".

| # | Data | Decisão | Motivo |
|---|---|---|---|
| 1 | 2026-12-11 | Pacote `@niloodev/frog-ui` no npmjs, código público no GitHub, licença MIT | `frog-ui` já tem dono; o GitHub Packages exige token até para instalar pacote público |
| 2 | 2026-12-11 | CSS puro com tokens e `@layer`, mais `tailwind.css` opcional | Serve a qualquer projeto React, sem runtime e sem obrigar Tailwind |
| 3 | 2026-12-11 | Só tema escuro, com destaques prontos e cor própria | Fiel ao Vee. Os tokens semânticos deixam a porta aberta para um tema claro |
| 4 | 2026-12-11 | Zero dependência em runtime; recursos nativos (`<dialog>`, Popover API) e hooks próprios | Peso. O navegador já resolve camada superior, Esc e foco |
| 5 | 2026-12-11 | React 19 como mínimo | `ref` como prop e Popover API no JSX; os projetos do autor já usam |
| 6 | 2026-12-11 | Harness tamanho M do `bootstrap-architecture-atomic`, sem o Stop gate | O S não cobre acessibilidade, visual nem orçamento |
| 7 | 2026-12-11 | Storybook para cada componente e showcase para telas completas | Pedido do autor. Papéis separados, sem duplicar documentação |
| 8 | 2026-12-11 | Código, commits e README em inglês; `docs/` e agentes em pt-BR | Mesmo padrão do Vee |
| 9 | 2026-12-11 | Quatro revisores: quality, security, ui e performance | `ui` une visual e acessibilidade; `performance` cuida dos orçamentos |
| 10 | 2026-12-12 | TypeScript 6.0 | O `typescript-eslint` 8 ainda não aceita o 6.1 ou o 7 |
| 11 | 2026-12-12 | `text-dim` mais claro que no Vee e `text-faint` só decorativo | No Vee tinham 3.1:1 e 1.8:1, abaixo do mínimo AA |
| 12 | 2026-12-12 | Trio VT323, JetBrains Mono e Silkscreen, no lugar da Geist Mono | É a identidade do portfólio e do protótipo do Vee |
| 13 | 2026-12-12 | Material "console tátil": teclas, poços, painéis, LEDs e fósforo | A primeira versão, chapada, foi reprovada pelo autor |
| 14 | 2026-12-12 | Orçamentos sobem para 1,5 KB, 60 KB e 32 KB (Button, JS, CSS) | O autor trocou peso por beleza. Zero dependência não muda |
| 15 | 2026-12-12 | Peças das etapas 2, 4, 5 e 6 antecipadas para a etapa 1 | Sem janela, cartão, campos e abas nenhuma tela de exemplo fica rica |
| 16 | 2026-12-12 | Clone do portfólio do autor em `lab/portfolio`, fora do git | Prova de que o pacote basta para um site real, e fonte das animações e peças que faltam. A importação para o repositório do portfólio é feita depois, por lá |
| 17 | 2026-12-12 | Quinto revisor, `design-critic`, que vê as telas e dá nota. Roda antes da validação do usuário (complementa a #9) | Pedido do autor: crítica dura de beleza e usabilidade. O `ui` só lê código |
| 18 | 2026-12-12 | `design-critic` no fim de toda demanda visual, em rodadas com avaliador novo, até a nota mínima 9 e nenhum eixo abaixo de 8 (complementa a #17) | Pedido do autor: gostou do resultado e quer a régua em cada leva de componentes |
| 19 | 2026-12-12 | O clone do portfólio segue o design system como ele é: sem trocar tokens, sem modo plano e sem classe interna (muda a #16, que pedia cópia dos pixels) | Pedido do autor. O que precisar de remendo lá é defeito aqui: foi assim que saíram o título do `Topbar` e o cabeçalho do `Card` no celular |
| 20 | 2026-12-12 | O autor aprovou o visual da etapa 1 com a melhor nota em 8,98 e a última em 8,8, abaixo da mínima 9 (exceção à #18, só desta vez) | Sete avaliadores independentes, nenhum eixo abaixo de 8 e notas oscilando por gosto. A régua de 9 segue valendo para as próximas levas |
| 21 | 2026-12-12 | `Button` carregando usa `aria-disabled` em vez de `disabled`, e por isso virou `"use client"` | Com `disabled`, quem usa teclado perdia o foco ao enviar um formulário |
| 22 | 2026-12-12 | O pacote não limpa cor, `style` nem URL; a documentação diz como validar | Validar dentro custaria peso e esconderia o erro. Quem conhece a origem do valor é quem usa |
| 23 | 2026-12-12 | Borda de campo em repouso é `border-control` (3:1) e clareia no hover; `FeaturedCard` e `Tag` não reagem ao ponteiro | Escolha do autor. O campo fica fácil de achar, e só o clicável responde |
| 24 | 2026-12-12 | Data é texto `AAAA-MM-DD`, sem hora nem fuso, em `Calendar` e `DatePicker` | É o formato do `input` nativo e do formulário. Com `Date`, o dia muda conforme o fuso de quem abre |
| 25 | 2026-12-12 | Listas e calendários que abrem usam `popover="manual"` e o hook interno `usePopup`, que calcula a posição em JavaScript | A posição por âncora em CSS ainda falta no Firefox 128 e no Safari 18. Quando o mínimo subir, o hook encolhe |
| 26 | 2026-12-12 | `FileUpload` e `AvatarUpload` só recolhem os arquivos; enviar é de quem usa | Sem rede no pacote (`docs/SECURITY.md`). O progresso entra por `renderStatus` |
| 27 | 2026-12-12 | O Impeccable entra no fluxo de design: mede (detector), dá método (roteiros) e revisa movimento. A nota continua só do `design-critic` (complementa a #18) | Pedido do autor. Duas notas confundiriam; e o detector vê o que o axe não vê, como texto sobre degradê |
| 28 | 2026-12-12 | No máximo 3 rodadas do `design-critic` por demanda. Sem chegar a 9, o autor decide com a nota e os achados na mão (muda a #18) | Pedido do autor. Nos formulários foram cinco rodadas, de 8,0 a 8,8, com ganho cada vez menor por rodada |
| 29 | 2026-12-12 | O autor aprovou os formulários com a nota em 8,8, e o `docs/PRODUCT.md` | Ele usou as telas e gostou. Vale a #28 |
| 30 | 2026-12-12 | `inline` em `Combobox`, `MultiSelect` e `DatePicker` deixa a lista ou o calendário na página, sempre aberto | Serve a filtros e painéis, e mostra a peça inteira no catálogo sem marcação à parte |
| 31 | 2026-12-12 | `Dialog`, `AlertDialog` e `Drawer` usam o `<dialog>` nativo com `showModal()`, e o resto, `popover="manual"` | O navegador cuida de foco preso, volta do foco e camada de cima, sem portal. O conteúdo herda o destaque de onde está |
| 32 | 2026-12-12 | Avisos por uma função `toast()` e um `Toaster`, sem provider nem hook | Dá para chamar de fora do React, como num erro de rede. Com modal aberto, o `Toaster` se muda para dentro dele |
| 33 | 2026-12-12 | Quem abre uma camada entra como elemento na prop `trigger`, e recebe por cima `ref`, `onClick` e `aria-*` | Evita um botão dentro de outro e peças soltas do tipo `DialogTrigger`. Pede um elemento que repasse props e `ref`, como os daqui |
| 34 | 2026-12-12 | `Button` carregando não fala sozinho: marca `aria-busy`, e quem anuncia o fim é um `toast` ou `role="status"` | Região viva dentro de botão mudaria o nome dele. Resolve o achado aberto da etapa 1 |
| 35 | 2026-12-12 | O autor aprovou as camadas e os avisos com a nota em 8,95 | Ele usou a tela e gostou. Vale a #28. No fim pediu títulos de grupo mais claros no menu do catálogo, e o `NavList` mudou para todos |
| 36 | 2026-12-12 | Aviso com `action` fica até alguém fechar. No máximo 20 esperam na fila, e o mais antigo da espera sai | Seis segundos não dão para quem chega pelo teclado (WCAG 2.2.1). Um erro que se repete não pode encher a memória |
| 37 | 2026-12-12 | `AppShell` desenha a lateral uma vez ao lado e outra na gaveta, esta só enquanto aberta | Uma cópia só, movida por CSS, não ficaria na camada de cima nem prenderia o foco. O custo é o estado interno da lateral não passar de uma para a outra |
| 38 | 2026-12-12 | `CommandPalette` filtra dentro do pacote, com nota por posição do texto, e mostra no máximo 50 linhas | Evita dependência de busca e mantém a digitação leve com centenas de comandos |
| 39 | 2026-12-12 | `Accordion` usa `<details>` nativo | A busca da página acha o texto fechado, e funciona sem JavaScript. Onde falta `::details-content`, abre sem animar |
| 40 | 2026-12-12 | O autor aprovou a navegação e o layout com a nota em 8,65 | Ele usou a tela e gostou. Vale a #28 |
| 41 | 2026-12-12 | Todo item do `NavList` passa pelo `Tooltip`, que fica desligado quando não há o que dizer | Trocar a árvore ao recolher remontaria os itens, e o foco e a animação se perderiam. Custa 1,8 KB a quem importa só o `NavList` |
| 42 | 2026-12-12 | `ImageCropper` e `ColorPicker` entram no catálogo da v0.1.0 | Pedido do autor. Saem com `<canvas>` e contas simples, sem dependência |
| 43 | 2026-12-12 | `ImageCropper` recorta no próprio campo, sem abrir diálogo. A janela é fixa e a foto se move atrás dela | Funciona igual com dedo, mouse e teclado, e cabe num formulário. Quem quiser num diálogo, põe dentro de um |
| 44 | 2026-12-12 | Cores de série em ordem fixa (verde, magenta, âmbar, azul, vermelho), conferida para daltônicos e contraste | São mais claras que o recomendado para gráficos: é o fósforo, a identidade. Por isso há sempre legenda e tabela |
| 45 | 2026-12-12 | Gráficos em SVG esticado com textos em HTML, sem medir a tela | Saem prontos do servidor e não precisam de `ResizeObserver`. Custo: sem rótulo que desvia de outro |
| 46 | 2026-12-12 | `DataTable` sem virtualização, com linha em `memo` | Tabela virtualizada está fora do escopo. Com 1.000 linhas, escolher uma redesenha só ela |
| 47 | 2026-12-13 | Uma rodada só do `design-critic` por demanda, pedida bem detalhada, e todos os achados corrigidos antes de mostrar (muda a #18 e a #28) | Pedido do autor. Na etapa 5, três rodadas deram 8,1, 8,1 e 8,1: a nota parou e cada rodada só trazia detalhes novos |
| 48 | 2026-12-13 | O autor aprovou a etapa 5 com a nota em 8,1 | Ele usou as telas. Vale a #28, a última vez com três rodadas |
| 49 | 2026-12-13 | `HANDBOOK.md`, em inglês, na raiz e dentro do pacote: guia para IAs que escrevem apps com o frog-ui | Pedido do autor. Junta contrato, receitas e as armadilhas que achamos. Fica em `node_modules`, onde o agente de quem usa procura |
| 50 | 2026-12-13 | Virtualização sai do "Fora de escopo": a `DataTable` vai desenhar só as linhas à vista (muda a #46) | Decisão do autor: sistemas que lidam com muita informação são um pilar do frog-ui |
| 51 | 2026-12-13 | `@example` curto no JSDoc dos componentes de entrada, um trecho pronto para o `AGENTS.md` de quem usa no README, e uma skill `frog-ui` no pacote | O agente de quem usa lê primeiro os tipos e o arquivo de instruções do projeto. O `llms.txt` fica para a publicação do site |
| 52 | 2026-12-13 | Página Changelog no showcase, lida direto do `CHANGELOG.md`, com selo "New" no catálogo para o que entrou na última versão. Atualizar o arquivo a cada commit e a cada release é regra | Pedido do autor. Uma fonte só: a página nunca diverge do arquivo, e um teste barra formato errado |
| 53 | 2026-12-13 | `Titlebar` e `TerminalPrompt` saem de dentro da `Window` e do `Terminal`, que passam a usá-los. O `BootScreen` não é camada: aparece no lugar do app até o `onEnter` | Uma peça só para cada forma, sem duplicar. Uma tela de abertura sobre o app pediria foco preso e o app montado por baixo, sem ganho |
| 54 | 2026-12-13 | Na etapa 6, mais duas rodadas do `design-critic` depois da primeira, cada uma com todos os achados corrigidos (exceção à #47) | Pedido do autor: a abertura é a primeira impressão do pacote e pede mais lapidação |
| 55 | 2026-12-13 | `Topbar` e `Titlebar` seguem separadas | Decisão do autor. A `Topbar` é a barra da página (marca, navegação, presa no topo, aprovada na etapa 4); a `Titlebar` é a cabeça de uma janela ou painel |
| 56 | 2026-12-13 | Etapa 7 sem o teste num projeto Vite e Next novos e sem aparelhos e leitores de tela; entram as medições de desempenho, o CI por SHA, o showcase, o changelog e depois o SEO do showcase | Decisão do autor: outro agente dele já usa o pacote num projeto de verdade, e os aparelhos ficam com ele |
| 57 | 2026-12-13 | Showcase com rotas por caminho e cada página desenhada em HTML no build (React `prerender`), mais sitemap, `llms.txt`, Open Graph e JSON-LD. Os links `#/` antigos mudam para o caminho. O JS não é dividido por componente | Pedido do autor (SEO). Com hash, o Google via uma página só; com o HTML pronto, o LCP no 4G lento caiu de 2,0 s para 0,97 s, então dividir o JS não compensa |
| 58 | 2026-12-13 | O showcase e o Storybook saem na Vercel, em `frog-ui.niloo.dev` (o Storybook em `/storybook/`), em vez do GitHub Pages | Decisão do autor. Domínio próprio, site na raiz e `robots.txt` que vale |
| 59 | 2026-12-13 | A `0.1.0` saiu da máquina do autor, pelo staged publishing do npm; daqui em diante, só pela tag, com OIDC, no ambiente `npm` do GitHub e sem scripts de instalação | O npm só liga o Trusted Publisher num pacote que já existe. O ambiente deixa exigir aprovação antes de publicar |
| 60 | 2026-12-13 | A base de tecla (`key-depth`) é só sombra, fora do layout, em `Button`, `IconButton` e `Select` | Pendência #25 do Vee, escolha do autor: lado a lado, os poços desciam 1,5px. Botões empilhados sem espaço pedem `gap` de 3px |
| 61 | 2026-12-13 | Etapa 8 (0.2.0): fonte com reservas do mesmo tamanho, `maxHeight` no `Terminal` e as pendências do Vee de acessibilidade e de API (#1, #4, #5, #7 a #11, #14 a #18, #21, #24, #25). As grandes (#12, #13, #19, #20, #23) ficam numa tarefa do quadro do autor | Pedido do autor depois do primeiro uso no Vee |
| 62 | 2026-12-13 | `SegmentedControl` e `ColorPicker` importam o `Tooltip` (uns 3 KB gzip a mais quando o app não usa `Tooltip` em outro lugar) | Itens só com ícone e cores com nome precisam de um nome visível; o total do pacote não muda |
