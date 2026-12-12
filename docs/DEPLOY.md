# Distribuição

| O quê | Onde | Como |
|---|---|---|
| Pacote | npmjs, `@niloodev/frog-ui` | Etapa 7: tag `vX.Y.Z` dispara o release |
| Showcase e Storybook | GitHub Pages, `/` e `/storybook` | Etapa 7 |

Nada foi publicado ainda. Sem variável de ambiente.

## Versão

SemVer no `package.json`. No release, mova o `[Unreleased]` do `CHANGELOG.md` para a versão. O que conta como quebra está em `docs/API.md`.

## Conferir o pacote antes de publicar

```bash
npm run check
npm pack --dry-run
```
