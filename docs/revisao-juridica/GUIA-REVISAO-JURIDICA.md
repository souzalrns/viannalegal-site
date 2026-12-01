# Revisão jurídica do guia «Como tirar a cidadania portuguesa» — 2026-12-01

Ficheiro: `next-app/content/blog/como-tirar-cidadania-portuguesa.mdx` (5.106 palavras, versão do PR #71).
Método: cada afirmação jurídica conferida com `docs/fontes/` (Lei Orgânica n.º 1/2026 com a Retificação 17/2026, e RERN). Texto de lei só dessas fontes.
Esta revisão **não substitui a validação final da Dra. Kathia Vianna**.

## Resultado
- 22 afirmações jurídicas verificadas: **19 confirmadas**, **2 imprecisas (corrigidas neste PR)**, **1 sem fonte em `docs/fontes/` (para a Kathia)**.
- Itens que dependem de fontes fora de `docs/fontes/` (Portal da Justiça, gov.pt, quadros de prazos do IRN): **não verificados** (ver secção 4).

## 1. Confirmadas
| Afirmação no guia | Fonte |
|---|---|
| Lei Orgânica 1/2026 publicada a 18/05 e em vigor a 19/05/2026 | Título da LO; art. 8.º (entra em vigor no dia seguinte ao da publicação) |
| Procedimentos pendentes à data da entrada em vigor continuam sob a redação anterior | LO, art. 7.º, n.º 2 |
| Filhos: nascidos no estrangeiro, inscrição do nascimento ou declaração; sem exigência de residência | Lei 37/81, art. 1.º, n.º 1, al. c) |
| Netos: ascendente de 2.º grau, nacionalidade originária não perdida, declaração, laços de efetiva ligação | art. 1.º, n.º 1, al. d) |
| Netos: n.º 3 introduzido pela LO 1/2026 | art. 1.º, n.º 3 (redação nova no art. 2.º da LO) |
| Filhos menores/incapazes de quem adquira a nacionalidade | art. 2.º |
| Casamento: mais de 3 anos, declaração na constância do casamento | art. 3.º, n.º 1 |
| União de facto: mais de 3 anos à data da declaração e decisão judicial de reconhecimento | art. 3.º, n.º 3 |
| Adoção: aquisição por declaração | art. 5.º |
| Naturalização: 7 anos (países de língua oficial portuguesa e UE) / 10 anos (restantes) | art. 6.º, n.º 1, al. b) |
| Naturalização inclui requisitos de integração e outros | art. 6.º, n.º 1, als. c) a i) |
| Bisnetos (3.º grau): 5 anos de residência legal, dispensa da al. b); o Governo «pode» conceder | art. 6.º, n.º 8 |
| Filhos de estrangeiros nascidos em Portugal: hipóteses com condições próprias | art. 1.º, n.º 1, als. e) a g) |
| Distinção atribuição (originária) / aquisição | Estrutura da lei (Cap. I e II) |
| Declarações consulares prestadas fisicamente pelo requerente | art. 17.º, n.º 1 |
| Taxa oficial depende da via e consta do RERN | RERN (anexo de emolumentos) |
| Regulamentação em curso (remissão para a página própria) | LO, art. 4.º (prazo de 90 dias) |
| «Netos mantêm via própria com requisitos de integração» (answer_block) | art. 1.º, n.º 1, al. d) e n.º 3 |
| Não se exige residência a filhos nem a netos | arts. 1.º, n.º 1, als. c) e d) e n.º 3 (a al. b) do art. 6.º, n.º 1 não é exigida) |

## 2. Imprecisões corrigidas neste PR (corrigíveis com fonte)
1. **FAQ «Posso pedir a cidadania morando no Brasil?»** respondia «Sim» de forma geral e dizia que o posto consular «intervém como conservatória intermediária». A naturalização exige residência legal em Portugal (art. 6.º, n.º 1, al. b)), e o art. 17.º prevê exceção à presença física (n.º 2). Reescrita com a distinção por via, o art. 17.º, n.os 1 e 2, e a remissão ao art. 6.º. A expressão «conservatória intermediária» foi retirada por falta de fonte (ver 3.1).
2. **Netos, n.º 3**: o guia dizia apenas que o n.º 3 «remete para requisitos do artigo 6.º». Passa a indicar as alíneas c) a h) do n.º 1 do art. 6.º e o seu conteúdo (língua e cultura, direitos e deveres, adesão ao Estado de direito, inexistência de condenação grave, ameaça à segurança e medidas restritivas).
Também atualizado `date_modified` para 2026-12-01.

## 3. Para a Dra. Kathia (conteúdo jurídico/prático sem fonte em `docs/fontes/`)
1. **«Conservatória intermediária»** (função do posto consular): não consta do art. 17.º da Lei 37/81 nem de outra fonte em `docs/fontes/`. Existe em outros artigos do site; confirmar a base (Regulamento da Nacionalidade, não incluído nas fontes) antes de a repor.
2. **Pedidos pendentes (cap. 1)**: o guia manda separar «comprovativos de apresentação» de «registos de mera preparação, como a encomenda de certidões ou um agendamento». O art. 7.º, n.º 2 diz apenas «procedimentos administrativos pendentes»; a lei não define o que conta como pendente. Confirmar se esta distinção é a posição segura ou se deve ser neutralizada.
3. **União estável**: o guia sugere «verificar o reconhecimento necessário» para a união estável brasileira. O art. 3.º, n.º 3 exige decisão judicial de reconhecimento pelo tribunal competente; confirmar se a união estável (inclusive escritura pública) serve de base na prática do IRN.
4. **Prazos**: o guia usa quadros do IRN de outubro de 2026 (`content/prazos-data.ts`); a fonte não está em `docs/fontes/`. Confirmar a data e a origem dos quadros antes de publicar.
5. **Art. 3.º, n.º 4** (casamento/união de facto dependem da não verificação das situações das als. f) a h) do art. 6.º, n.º 1): o guia não o menciona. Decidir se deve constar.

## 4. Verificação na web (feita em 2026-12-01 após aprovação do acesso)
| Frase/link do guia | Resultado |
|---|---|
| Portal da Justiça: envio por correio para um balcão Nacionalidade e submissão online por mandatários | **Confirmado.** A página indica dois canais não presenciais: online por «mandatários (advogados e solicitadores)», para todas as tipologias, e por correio para um balcão Nacionalidade. Ajuste de redação feito neste PR («mandatários (advogados e solicitadores)»). A página não menciona consulados como canal de submissão: o guia só remete para as instruções do posto, sem afirmar que o consulado recebe o pedido por este canal. |
| Acompanhamento online com exceções, incluindo a atribuição por inscrição do nascimento no registo civil português | **Confirmado.** As exceções incluem a atribuição por inscrição do nascimento no registo civil português (incluindo consulados) e certos pedidos de transcrição/inscrição tardia (Estado Português da Índia antes de 1962; Angola, Cabo Verde, Guiné-Bissau, Moçambique, São Tomé e Príncipe e Timor-Leste antes de 1975). O guia só cita a primeira, o que não é errado. |
| gov.pt «Pedir o primeiro Cartão de Cidadão» | **Link ativo e título coincide.** O texto do «como e onde» não foi legível na verificação. |
| Links do Diário da República (Lei Orgânica 1/2026 e Lei 37/81 consolidada) | **Não confirmados.** As páginas exigem JavaScript e a verificação automática não leu o conteúdo. Conferir abrindo no navegador. |

## 5. Observações editoriais (sem alteração)
- A página usa «cidadania» e a lei «nacionalidade»; coerente com a pesquisa do público, mantido.
- O guia não menciona a presunção de conhecimento do português para nacionais de países de língua oficial portuguesa (art. 6.º, n.º 10), relevante para brasileiros na naturalização e nos netos. Sugestão (decisão da Kathia).
- O Aviso final («conteúdo informativo, a validar caso a caso») está presente; o guia não promete resultado nem prazo garantido.
