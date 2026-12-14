# frog-ui

Design system retrô de terminal para React, publicado no npm como `@niloodev/frog-ui`. Nasceu da estética do [Vee](https://github.com/niloodev/vee). Estado: publicado, versão e próximas etapas em `docs/ROADMAP.md`.

Stack: React 19 (peer), TypeScript strict, CSS puro com `@layer`, tsdown, Storybook, Vite. Zero dependência em runtime.

## Onde está cada coisa

| Preciso de... | Leia |
|---|---|
| Camadas, anatomia das unidades, orçamentos, Definition of Done | `docs/ARCH.md` (sempre carregado) |
| Regras de código e de escrita | `docs/RULES.md` (sempre carregado) |
| Tokens, estética, receitas e acessibilidade | `docs/DESIGN.md` (sempre carregado) |
| Para quem é, promessa e o que não se inventa | `docs/PRODUCT.md` |
| Catálogo, escopo e vocabulário | `docs/DOMAIN.md` |
| Entradas do pacote e contrato público | `docs/API.md` |
| O que vem agora e o histórico | `docs/ROADMAP.md` |
| Por que algo é assim | `docs/DECISIONS.md` |
| Release, npm e GitHub Pages | `docs/DEPLOY.md` |
| Como quem usa o pacote deve usá-lo (para IAs, em inglês, vai no pacote) | `HANDBOOK.md` e `skill/frog-ui/SKILL.md` |
| Cadeia de suprimentos e entradas não confiáveis | `docs/SECURITY.md` |

Leia a doc do assunto antes de mexer nele.

## Comandos

Node 26 (`.nvmrc`): confira `node -v` antes, o padrão da máquina pode ser outro.

```bash
npm run storybook        # componentes isolados, porta 6006
npm run dev              # showcase, porta 5180
npm run check            # lint, formato, tipos, testes, build, tamanho e pacote
npm run build:storybook && npm run build:showcase && npm run test:e2e   # axe e teclado no navegador
npm run format           # Prettier
```

`lab/` fica fora do git: ali ficam sites reais refeitos com o pacote (hoje, o portfólio do autor). O que precisar ser refeito à mão lá é peça que falta aqui.

## Fluxo por etapa

1. Pegue a etapa em `docs/ROADMAP.md` e crie a branch `stage-N-nome` (fora do roadmap: `feat/`, `fix/`, `docs/`, `chore/`).
2. Skill `new-component` para cada unidade.
3. Skill `verify` e, se algo mudou na tela, skill `design-review`: o Impeccable mede e dá método, o `design-critic` dá nota, numa rodada só, bem detalhada, e todos os achados dela são corrigidos. Depois **pare e peça a validação do usuário no Storybook e no showcase**. Os outros revisores só rodam depois do ok.
4. Com o ok, comando `/close-stage`: revisores em paralelo, correções, registro nas docs e commit.
5. Skill `pr-review` na branch inteira antes de cada push. Push, PR, tag e publicação só quando o usuário pedir; o merge é dele.

## Regras duras

- Docs mudam no mesmo commit do comportamento que descrevem. Todo comportamento novo tem teste.
- Nenhuma dependência em runtime sem decisão registrada.
- Todo commit que muda o pacote ganha um item no `[Unreleased]` do `CHANGELOG.md`, que vira a página Changelog do showcase. Mudança que quebra leva o caminho de migração. O release segue `docs/DEPLOY.md`.
- Conventional Commits em inglês, nunca direto na `main`.
- O autor é a pessoa: sem assinatura nem menção a ferramentas de IA em commits, branches, PRs ou código.
- Nada do "Fora de escopo" de `docs/DOMAIN.md` sem decisão registrada. Pedido que contradiz `docs/DECISIONS.md`: pare e pergunte.
