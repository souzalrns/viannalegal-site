# C04.06 · Indeferimento, reação, oposição e nulidade, K1–K5

Base `5c0c2f8`, merge do #150. Foi preservada a URL do guia existente e ampliado o diagnóstico de fundamentos. Os novos guias têm destinos próprios para reação à decisão, reapresentação, oposição geral e nulidade. O guia de casamento remete ao percurso geral da oposição e mantém o recorte específico do casal.

| Código | Intenção | Palavras/meta |
|---|---|---:|
| K1 | [Motivos e provas no indeferimento](../../next-app/content/blog/por-que-processos-de-cidadania-portuguesa-sao-indeferidos-e-como-recorrer.mdx) | 2.219/2.200 |
| K2 | [Reação administrativa ou judicial](../../next-app/content/blog/como-recorrer-indeferimento-nacionalidade-portuguesa.mdx) | 2.210/2.200 |
| K3 | [Novo pedido depois de indeferimento](../../next-app/content/blog/novo-pedido-nacionalidade-depois-indeferimento.mdx) | 1.409/1.400 |
| K4 | [Oposição dos arts. 9.º e 10.º](../../next-app/content/blog/oposicao-aquisicao-nacionalidade-portuguesa-artigos-9-10.mdx) | 2.028/2.000 |
| K5 | [Nulidade, prova e efeitos registrais](../../next-app/content/blog/nulidade-nacionalidade-portuguesa-documentos-falsos.mdx) | 1.667/1.600 |
| Total | Cinco intenções | 9.533/9.400 |

| Código | SIM 1 · Superior para a intenção consultada | SIM 2 · Mais apto para referência e citação |
|---|---|---|
| K1 | Distingue os fundamentos liminares, o requisito substantivo, a peça ausente e a insuficiência de prova. | Relaciona os fundamentos com o ato, a lei da modalidade e os documentos que os confirmam. |
| K2 | Explicita a regra especial de um ano e a exceção liminar, compara meios judiciais e administrativos e organiza as datas de notificação. | Expõe o art. 61.º do Regulamento junto ao CPTA e ao CPA, com o propósito e o limite de cada prazo. |
| K3 | Compara as duas datas à luz da transição e distingue facto novo, documento novo e efeito da decisão. | Liga a regra temporal ao art. 7.º e descreve exemplos de residência, filiação e oposição. |
| K4 | Trata o âmbito da vontade, os fundamentos, a participação, a citação, a sentença e o registo em cada regime aplicável. | Indica o marco da data do registo, a legislação transitória e o contexto da decisão constitucional sobre redação anterior. |
| K5 | Identifica a relação entre documento ou declaração e ato, com os efeitos sobre o assento, apatridia e boa-fé. | Distingue o art. 12.º-A da consolidação do art. 12.º-B e liga o averbamento à fonte regulamentar. |

O [registo de revisão](INDEFERIMENTOS-OPOSICAO-REVISAO.json), a [extração](INDEFERIMENTOS-OPOSICAO-ESTRUTURA.csv) e o [mapa](INDEFERIMENTOS-OPOSICAO-MAPA-COTEJO.csv) documentam as perguntas da Cidadania e Visto nas páginas de indeferimento, lei nova e fraude na residência, bem como as oportunidades extraídas do corpo. A análise complementar abrangeu Clube do Passaporte, Ana Pimenta Advogados, Tutto a Posto, a compilação da Ordem dos Advogados e fontes do Diário da República, do Tribunal Constitucional e do Centro de Estudos Judiciários.

A página anterior citava apenas o prazo geral de três meses do CPTA. A revisão acrescenta a regra especial do art. 61.º, n.º 1, e a exceção expressa do n.º 2. Nos casos concretos, a classificação do ato, a notificação e os efeitos da reação administrativa precisam de ser verificados para apurar a data-limite.

## Validação

Build 143/143 e dez testes unitários. O cotejo estrito passou com nove verificações e 33 exclusões fundamentadas. Usou `--maximo 0` e o HTML do build. O Playwright verificou K1–K5 e E7 em computador e iPhone 13. Capturas e resultado do cotejo em `/workspace/shared/downloads/viannalegal-indeferimentos`.
