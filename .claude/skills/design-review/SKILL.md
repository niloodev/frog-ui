---
name: design-review
description: Passa uma demanda visual do frog-ui pelo design-critic, em rodadas, até a nota mínima 9. Usar sempre no fim de cada leva de componentes ou atualização que muda algo na tela, antes de mostrar ao usuário ("passa no crítico", "que nota ficou?").
---
# Nota de design

**Portão:** média mínima **9**, nenhum eixo abaixo de 8. Sem isso a demanda não é mostrada como pronta.

Vale para toda demanda que muda o que se vê: componente, token, story ou showcase. Só docs, testes, build ou tipos: não roda, e diga isso no resumo.

## 1. Antes

Skill `verify` verde. Olhe você as capturas primeiro: não gaste uma rodada com o que já dá para ver.

## 2. Briefing

Os avaliadores não conhecem a conversa. Escreva num arquivo da pasta temporária, o mesmo para todas as rodadas:

| Item | Conteúdo |
|---|---|
| Objetivo | O que mudou, para quem, o que a tela precisa causar |
| Onde olhar | URLs no ar (showcase e stories da leva) e recortes úteis |
| Referências | Capturas do Vee, do portfólio e das bibliotecas |
| Recusado antes | O que o usuário já reprovou e o que já aprovou |
| Usar de verdade | Erro, vazio, texto longo, teclado, 390 px, cor própria, material plano |

## 3. Rodadas

1. Um `design-critic` **novo** por rodada, com pasta de capturas própria. Nunca conte notas nem achados anteriores, nem a nota que falta.
2. Não mude os arquivos enquanto ele avalia.
3. Corrija todos os achados. Na causa: se o defeito é do pacote, conserte no pacote, não no showcase.
4. `verify` de novo e próxima rodada, até passar.

**Não vale** suavizar o briefing, mudar a régua, escolher a melhor nota entre avaliadores ou esconder um achado. Se a nota empacar por gosto, ou se um achado contradiz algo que o usuário aprovou, pare e leve o impasse a ele.

## 4. Entrega

Placar por rodada (`rodada | média | pior eixo | o que mudou`), achados recusados com o motivo, e o que olhar. A palavra final é do usuário.
