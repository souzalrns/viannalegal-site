# C04.06 · Oposição e alterações do vínculo, E7–E11

Base `7760535`, merge do #136. Cinco guias na Biblioteca Jurídica, com ligações a partir do E1.

| Código | Intenção principal | Palavras/meta |
|---|---|---:|
| E7 | [Fundamentos, ação de oposição e notificação](../../next-app/content/blog/oposicao-nacionalidade-portuguesa-casamento.mdx) | 1.818/1.800 |
| E8 | [Mais de seis anos e filhos comuns portugueses](../../next-app/content/blog/nacionalidade-casamento-seis-anos-filhos-comuns.mdx) | 1.540/1.500 |
| E9 | [Separação e divórcio durante a tramitação](../../next-app/content/blog/divorcio-durante-pedido-nacionalidade-portuguesa.mdx) | 1.616/1.600 |
| E10 | [Falecimento do cônjuge português](../../next-app/content/blog/falecimento-conjuge-durante-nacionalidade-portuguesa.mdx) | 1.413/1.400 |
| E11 | [Nulidade ou anulação do casamento](../../next-app/content/blog/casamento-anulado-nacionalidade-portuguesa.mdx) | 1.217/1.200 |
| Total | Cinco rotas | 7.604/7.500 |

Contagem do corpo e dos títulos pelo método do [lote E1–E6](CASAMENTO-UNIAO-RELATORIO.md).

## Cotejo e decisões

O [registo por pergunta](OPOSICAO-VINCULO-REVISAO.json), a [extração estrutural](OPOSICAO-VINCULO-ESTRUTURA.csv) e o [mapa de comparação](OPOSICAO-VINCULO-MAPA-COTEJO.csv) preservam 10 pontos de leitura do corpo e 41 exclusões de perguntas gerais ou instrumentais. A repetição da referência geral da Cidadania e Visto em quatro artigos explica por que as perguntas gerais são excluídas em cada peça especializada. O procedimento de homologação do divórcio é cotejado como conteúdo adjacente. A [página de serviço para cônjuges da Cidadania e Visto](https://www.cidadaniaevisto.com.br/servicos/cidadania-para-conjuge-de-portugues) também foi consultada. Ela indica avaliação de alterações de estado civil, sem desenvolver a separação de datas feita nos guias.

| Código | SIM 1 · Superior para a intenção consultada | SIM 2 · Mais apto para referência e citação |
|---|---|---|
| E7 | Atualiza a explicação da ação e separa comunicação administrativa, ação judicial e citação. | A fonte do prazo, o marco do registo e a transição estão ligados à resposta concreta. |
| E8 | Distingue «mais de seis anos» de «pelo menos seis», indica os dois patamares e a prova do filho já português. | Liga a formulação e a ressalva aos artigos precisos, com os registos que as sustentam. |
| E9 | Cruza o acórdão de divórcio durante a tramitação com o momento legal e variantes de separação, ação em curso e apresentação. | Cita a decisão judicial e identifica a parte afetada pela mudança da lei de 2026. |
| E10 | Separa quatro marcos de apresentação e registo e orienta a recolha de documentos quando o cônjuge faleceu. | Distingue a regra legal, a opinião jurídica publicada sobre óbito e o caso judicial de divórcio. |
| E11 | Aplica a proteção da aquisição de boa-fé ao estado do processo e distingue os efeitos sobre casamento e nacionalidade. | Liga o art. 3.º, n.º 2, à fonte civil sobre boa-fé e aponta a prova do registo e da decisão. |

Além da Cidadania e Visto, foram consultados Atlantic Bridge para a oposição, Exame Nacionalidade para seis anos, Jusbrasil para divórcio, DN Brasil para falecimento e a referência académica da Faculdade de Direito da Universidade de Lisboa para casamento putativo. Os ganhos foram confirmados no HTML da ViannaLegal. A decisão editorial não garante posicionamento ou citações.

## Fontes e pendências

E9 usa o [acórdão TCAS 13069/16](https://diariodarepublica.pt/dr/detalhe/acordao/2016-91539975) para a dissolução durante a tramitação e a lei atual para o regime de oposição. A aplicação ao óbito e a extensão da proteção da boa-fé a uma aquisição ainda pendente têm questões próprias registadas como E10-JUR-01 e E11-JUR-01 em [DUVIDAS.md](../DUVIDAS.md). Os guias delimitam a resposta de acordo com o texto legal e a natureza das fontes.

## Validação

Build 104/104, com aviso de múltiplos lockfiles na deteção da raiz. Dez testes unitários de cotejo aprovados e porta estrita com zero falhas. Playwright conferiu em computador e iPhone 13 as cinco rotas e o guia E1 atualizado. Validou HTTP, ligações internas, canónicos, sitemap, metadados, BlogPosting e FAQPage com as perguntas visíveis, e largura da página.

A reprodução e o próximo bloco constam de [CONTINUIDADE-EDITORIAL.md](../CONTINUIDADE-EDITORIAL.md).
