# Distribuição

| O quê | Onde | Como |
|---|---|---|
| Pacote | npmjs, `@niloodev/frog-ui` | A tag `vX.Y.Z` dispara `.github/workflows/release.yml` |
| Showcase e Storybook | Vercel, `https://frog-ui.niloo.dev/` e `/storybook/` (`vercel.json`, `npm run build:site`) | Etapa 7 |

Nada foi publicado ainda. Sem variável de ambiente.

## Showcase para busca

`npm run build:showcase` faz três passos: o build do app, um build de servidor (`showcase/src/entry-server.tsx`) e `scripts/prerender-showcase.mjs`, que desenha cada página em HTML.

| Sai em `showcase/dist` | Para quê |
|---|---|
| `index.html` de cada rota (`components/<id>/`, `changelog/`) | Conteúdo, título, descrição, canonical, Open Graph e JSON-LD sem depender de JS. O título e a descrição vêm de `showcase/src/head.ts` |
| `404.html` | Página de erro da Vercel, com `noindex` |
| `robots.txt` | Libera tudo e aponta o sitemap |
| `sitemap.xml` | Todas as páginas que valem busca. Envie no Search Console depois de publicar |
| `llms.txt` | Resumo para IAs, com a lista de componentes |
| `favicon.svg` | O sapo, desenhado do `FrogMark` |

- As rotas são caminhos na raiz do domínio. Endereços antigos com `#/` mudam para o caminho certo ao abrir. A Vercel acrescenta a barra no fim (`trailingSlash`), como no canonical.
- O Node da Vercel vem do `engines` do `package.json` ou do painel. Se o 26 do `.nvmrc` não estiver lá, use o mais novo que houver: o build não depende de nada só do 26.
- A imagem de compartilhamento é `showcase/public/og.png`. Para refazer, com o showcase no ar: `node scripts/og-image.mjs http://localhost:5181/`.
- Os endereços do site estão em `showcase/src/head.ts` (`SITE`), em `showcase/index.html` (imagem de compartilhamento) e no `homepage` do `package.json`. Domínio novo muda os três.

## Versão

SemVer no `package.json`. O que conta como quebra está em `docs/API.md`.

## Publicar uma versão

1. Numa branch: versão nova no `package.json` (e no `package-lock.json`), e o `[Unreleased]` do CHANGELOG vira `[X.Y.Z] - AAAA-MM-DD`.
2. Commit, merge na `main` e a tag no commit do merge: `git tag vX.Y.Z && git push origin vX.Y.Z`.
3. O workflow confere que a tag bate com a versão e que o CHANGELOG tem a versão datada, instala sem scripts, roda `npm run check` e publica com OIDC, sem token guardado. A procedência (provenance) sai sozinha.
4. Se o npm segurar a versão para revisão (staged publishing), aprove em npmjs.com.
5. Release no GitHub com as notas da versão: `gh release create vX.Y.Z --notes-file <notas>`.

| Configuração que vive fora do repositório | Onde |
|---|---|
| Trusted Publisher: GitHub Actions, `niloodev/frog-ui`, workflow `release.yml`, ambiente `npm` | npmjs.com, página do pacote, Settings |
| Ambiente `npm` (pode exigir aprovação antes de publicar) | GitHub, Settings > Environments |

A `0.1.0` saiu da máquina do autor (decisão #59): o npm só liga o OIDC num pacote que já existe.

## Changelog a cada release

O `CHANGELOG.md` é a página "Changelog" do showcase (`#/changelog`): ela lê o arquivo e liga cada componente à página dele no catálogo. Os componentes adicionados na última versão ganham o selo "New" no catálogo.

| Quando | Faça |
|---|---|
| Em todo commit que muda o pacote | Um item no `[Unreleased]`, em inglês, para quem usa: o que muda para ele, com o nome do componente entre crases |
| No release | Troque `[Unreleased]` por `[X.Y.Z] - AAAA-MM-DD`, com a data do dia da tag, e abra um `[Unreleased]` novo e vazio em cima. Se a versão já estiver datada e a tag sair noutro dia, acerte a data antes |
| Mudança que quebra | Em `Changed` ou `Removed`, com o caminho de migração |

`src/changelog.test.ts` barra versão sem data, seção fora do Keep a Changelog e nome que o pacote não exporta.

## Conferir o pacote antes de publicar

```bash
npm run check
npm pack --dry-run
```
