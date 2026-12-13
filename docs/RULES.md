# Regras

## Código

1. Sem comentários. Exceção: JSDoc de 1 a 3 linhas em API pública (aparece no Storybook e no editor). Os componentes de entrada (`AppShell`, `DataTable`, `CommandPalette`, `Dialog`, `ImageCropper`, `LineChart`) também levam um `@example` curto: é o que o agente de quem usa lê primeiro (decisão #51).
2. Nomes que se explicam, sem abreviações.
3. Sem `any`. Exports nomeados; `export default` só onde a ferramenta exige.
4. Fora da unidade, import por `@/` e pelo barrel. Caminho relativo só dentro dela.
5. Ordem dos imports: externos, `@/`, relativos, com uma linha em branco entre os grupos.
6. Uma responsabilidade por arquivo, com os sufixos de `docs/ARCH.md`.
7. Cor, fonte, raio, sombra e duração só por token (`docs/DESIGN.md`).
8. `useEffect` só para sincronizar com algo externo. Valor derivado se calcula no render.
9. Primeiro o recurso nativo do navegador (`<dialog>`, `popover`, `<details>`); JavaScript só no que faltar.
10. Nada de acessar `window` ou `document` fora de efeito ou handler: o pacote roda no servidor.
11. Formatação é do Prettier.

## Escrita

| Onde | Idioma |
|---|---|
| Código, commits, branches, PRs, README, CHANGELOG, stories e showcase | Inglês |
| `AGENTS.md`, `docs/`, agentes, skills e respostas | pt-BR |

- Nunca use o travessão (U+2014). Use ponto, vírgula, parênteses, `>` ou `-`.
- Tabelas e tópicos no lugar de prosa. Um fato em um lugar só; os outros linkam.
- Voz da interface: segunda pessoa, sentence case, sem emoji. `[ ENTER ]`, `>` e `_` são tempero, no máximo um por tela.
