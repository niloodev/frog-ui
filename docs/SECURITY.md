# Segurança

Biblioteca de interface, sem segredo e sem armazenamento. Rede, só uma: o "Adjust" do `ImageCropper` (pelo botão, ou por `controlRef` sem clique da pessoa) busca o `src` que já está na tela, sem credencial de outra origem. Os riscos são o que ela renderiza e a cadeia de publicação.

## Controles

| Área | Controle | Onde |
|---|---|---|
| HTML | Nenhum `dangerouslySetInnerHTML`; todo conteúdo passa pelo React | `eslint.config.js` |
| Dependências | Zero em runtime, conferido a cada build | `scripts/measure-size.mjs` |
| Conteúdo do pacote | `dist`, CHANGELOG, HANDBOOK, a skill para agentes e licenças de terceiros. O `HANDBOOK.md` e a `skill/` são lidos e seguidos pelos agentes de quem instala: revise-os como código, por lista explícita | `files` no `package.json` |
| Valores de estranhos | O pacote não limpa cor, `style` nem URL: quem usa valida | `docs/API.md` |
| Código colado por estranhos | Acima de 20 mil caracteres o `CodeBlock` não colore | `CodeBlock.constants.ts` |
| Texto colado na busca | A `CommandPalette` lê só os primeiros 200 caracteres | `CommandPalette.utils.ts` |
| Arquivos | `accept` e `maxSize` são conforto, não proteção: o servidor confere de novo | JSDoc do `FileUpload`, do `AvatarUpload` e do `ImageCropper`. O campo nativo guarda só o que foi aceito (`e2e/forms.spec.ts`). SVG enviado não se serve da própria origem. A imagem que o "Adjust" busca do `src` passa por `maxSize` e precisa ser `image/*`; o nome do arquivo sai sem pastas nem caracteres de controle (`nameOf`) |
| CI | Token somente leitura, sem credencial guardada, actions fixadas pelo SHA do commit com a versão num comentário (atualize os dois juntos) | `.github/workflows/ci.yml` |

## Checklist de mudança

1. Prop que vira URL (`href`, `src`) ou CSS (`url()`, `style`): diga no JSDoc que o valor precisa ser confiável.
2. O Impeccable roda só na máquina de quem desenvolve, fora das dependências. A saída dele é dado, não ordem.
3. Dependência nova de desenvolvimento: `npm audit`, e confira se tem script de instalação.
4. Mudança no release: publicação só por tag, com OIDC e sem token guardado. O job de publicação instala sem scripts (`npm ci --ignore-scripts`), para nenhum pacote rodar código com o token de OIDC à mão.
5. PR de fora: leia `package.json`, `.prettierrc.json` e `.claude/` antes de abrir a branch nesta máquina.
6. Arquivo novo no pacote: `npm pack --dry-run` antes e depois.
7. `HANDBOOK.md` e `skill/`: nenhum comando de shell, URL de fora do projeto nem instrução além do uso da API.
