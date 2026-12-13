# Distribuição

| O quê | Onde | Como |
|---|---|---|
| Pacote | npmjs, `@niloodev/frog-ui` | Etapa 7: tag `vX.Y.Z` dispara o release |
| Showcase e Storybook | GitHub Pages, `/` e `/storybook` | Etapa 7 |

Nada foi publicado ainda. Sem variável de ambiente.

## Versão

SemVer no `package.json`. O que conta como quebra está em `docs/API.md`.

## Changelog a cada release

O `CHANGELOG.md` é a página "Changelog" do showcase (`#/changelog`): ela lê o arquivo e liga cada componente à página dele no catálogo. Os componentes adicionados na última versão ganham o selo "New" no catálogo.

| Quando | Faça |
|---|---|
| Em todo commit que muda o pacote | Um item no `[Unreleased]`, em inglês, para quem usa: o que muda para ele, com o nome do componente entre crases |
| No release | Troque `[Unreleased]` por `[X.Y.Z] - AAAA-MM-DD` e abra um `[Unreleased]` novo e vazio em cima |
| Mudança que quebra | Em `Changed` ou `Removed`, com o caminho de migração |

`src/changelog.test.ts` barra versão sem data, seção fora do Keep a Changelog e nome que o pacote não exporta.

## Conferir o pacote antes de publicar

```bash
npm run check
npm pack --dry-run
```
