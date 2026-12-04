# C04.06 · Prazos, pendências e transição, J5–J10 e A8

Base `b9d805c` (merge do #149). Quatro destinos foram ampliados e dois foram criados. J5 usa o pilar A8 como destino único. A compilação numérica de outubro e a fonte de dados do portal foram preservadas.

| Código | Intenção | Palavras/meta |
|---|---|---:|
| A8/J5 | [Prazos por via, fila e acompanhamento](../../next-app/content/prazos-e-acompanhamento.mdx) | 3.504/3.500 |
| J6 | [Quantos pedidos estão pendentes no IRN](../../next-app/content/blog/quantos-pedidos-nacionalidade-pendentes-irn.mdx) | 1.534/1.500 |
| J7 | [Como agir para o processo avançar](../../next-app/content/blog/como-acelerar-processo-nacionalidade-portuguesa.mdx) | 1.803/1.800 |
| J8 | [Diagnóstico do processo parado](../../next-app/content/blog/cidadania-portuguesa-para-quem-tem-processo-parado-ha-anos.mdx) | 2.002/2.000 |
| J9 | [Lei aplicável ao pedido pendente](../../next-app/content/blog/pedidos-pendentes-a-19-de-maio-de-2026-o-que-se-aplica.mdx) | 2.204/2.200 |
| J10 | [Prova de apresentação por canal](../../next-app/content/blog/como-provar-o-protocolo-antes-de-19-de-maio-de-2026.mdx) | 1.803/1.800 |
| Total | Seis destinos | 12.850/12.800 |

A contagem usa o corpo do conteúdo renderizado, sem frontmatter, notas e listas de fontes. A meta J5 de 2.200 palavras é abrangida pelo pilar de 3.500.

| Código | SIM 1 · Superior para a intenção consultada | SIM 2 · Mais apto para referência e citação |
|---|---|---|
| J5 | Explica a data de referência de cada quadro, compara observações equivalentes e orienta a ação na fase individual. | A tabela única explicita proveniência, via, serviço, recorte e limites do dado secundário. |
| J6 | Expõe as contagens do IRN e do Ministério comunicadas por canais diferentes, verifica o denominador e distingue entrada, carteira, saída e fase. | Mantém cada total junto da data, origem e definição. A cifra de 2026 é atribuída à divulgação jornalística. |
| J7 | Começa pelo problema que impede o avanço e orienta a diligência, o pedido de urgência ou a avaliação jurídica. | Oferece uma matriz de ações, delimita os resultados verificáveis e liga à deliberação de 20 de maio. |
| J8 | A lista diagnostica a última diligência pela prova de receção, acesso, exigência, junção ou registo. | Expõe uma sequência reproduzível com a fonte oficial dos estados e das exceções de consulta. |
| J9 | Trata os casos de formação da residência, pedido pendente, reapresentação e certidão posterior com a análise da data de corte. | Liga a conclusão ao art. 7.º, à versão da lei aplicável e aos exemplos de tramitação. |
| J10 | Mostra a finalidade de cada documento, incluindo os casos sem número, o mandato e a correspondência. | Aponta diretamente ao aviso da submissão online e identifica o contexto histórico do aviso postal de 2022. |

O [cotejo](PRAZOS-TRANSICAO-REVISAO.json), o [mapa](PRAZOS-TRANSICAO-MAPA-COTEJO.csv) e a [extração](PRAZOS-TRANSICAO-ESTRUTURA.csv) guardam a avaliação. Foram analisadas a tabela geral, a reprodução de setembro, o artigo de pendências e o guia da lei nova da Cidadania e Visto. Complementam o cotejo Você Português, Observador, DN Brasil e DefesaLegal. A matriz remete a J9 para saber a lei aplicável e a J10 para documentar as datas. O guia J7 trata das ações, o J8 do diagnóstico e I13/I14 dos requisitos específicos de urgência.

## Questões jurídicas

A data de atualização da página sobre entrega postal, julho de 2026, é diferente da data das medidas relatadas, agosto de 2022. A aplicação a expedições limítrofes em maio de 2026 continua para validação individual. A segunda formulação categórica da dúvida 109 foi corrigida no artigo de atribuição e aquisição. Já se tinha corrigido a primeira no guia CPLP, no #145.

## Validação

Build 139/139 e dez testes unitários. Onze verificações e 33 exclusões justificadas na porta estrita com `--maximo 0` e HTML do build. Playwright na rota do pilar, nos cinco guias e no artigo de atribuição e aquisição. Resultados e capturas em `/workspace/shared/downloads/viannalegal-transicao`.
