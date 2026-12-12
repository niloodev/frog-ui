# Segurança

Biblioteca de interface, sem rede, sem segredo e sem armazenamento. Os riscos são o que ela renderiza e a cadeia de publicação.

## Controles

| Área | Controle | Onde |
|---|---|---|
| HTML | Nenhum `dangerouslySetInnerHTML`; todo conteúdo passa pelo React | `eslint.config.js` |
| Dependências | Zero em runtime, conferido a cada build | `scripts/measure-size.mjs` |
| Conteúdo do pacote | `dist`, CHANGELOG e licenças de terceiros, por lista explícita | `files` no `package.json` |
| Valores de estranhos | O pacote não limpa cor, `style` nem URL: quem usa valida | `docs/API.md` |
| Código colado por estranhos | Acima de 20 mil caracteres o `CodeBlock` não colore | `CodeBlock.constants.ts` |
| CI | Token somente leitura, sem credencial guardada | `.github/workflows/ci.yml` |

## Checklist de mudança

1. Prop que vira URL (`href`, `src`) ou CSS (`url()`, `style`): diga no JSDoc que o valor precisa ser confiável.
2. Dependência nova de desenvolvimento: `npm audit`, e confira se tem script de instalação.
3. Mudança no release: publicação só por tag, com OIDC e sem token guardado.
4. PR de fora: leia `package.json`, `.prettierrc.json` e `.claude/` antes de abrir a branch nesta máquina.
5. Arquivo novo no pacote: `npm pack --dry-run` antes e depois.
