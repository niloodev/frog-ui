# Segurança

Biblioteca de interface, sem rede, sem segredo e sem armazenamento. Os riscos são o que ela renderiza e a cadeia de publicação.

## Controles

| Área | Controle | Onde |
|---|---|---|
| HTML | Nenhum `dangerouslySetInnerHTML`; todo conteúdo passa pelo React | `eslint.config.js` |
| Dependências | Zero em runtime, conferido a cada build | `scripts/measure-size.mjs` |
| Conteúdo do pacote | Só `dist`, por lista explícita | `files` no `package.json` |
| CI | Token somente leitura | `.github/workflows/ci.yml` |

## Checklist de mudança

1. Prop que vira URL (`href`, `src`) ou CSS (`url()`, `style`): diga no JSDoc que o valor precisa ser confiável.
2. Dependência nova de desenvolvimento: `npm audit`, e confira se tem script de instalação.
3. Mudança no release: publicação só por tag, com OIDC e sem token guardado.
4. Arquivo novo no pacote: `npm pack --dry-run` antes e depois.
