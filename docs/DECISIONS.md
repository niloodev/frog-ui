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
