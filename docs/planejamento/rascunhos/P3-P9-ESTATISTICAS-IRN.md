# P3 e P9 · Estatísticas e atualizações do IRN

Usar a rota existente de pedidos pendentes. A última tentativa de acesso direto ao balanço do IRN devolveu 503. O portal estatístico devolveu a página inicial, sem série por país na resposta consultada. A cifra já publicada no artigo tem referência datada. Não extrapolar uma série mensal nem preencher a desagregação por país a partir das percentagens por motivo.

## Que indicador serve para cada pergunta?

| Pergunta | Série necessária |
| --- | --- |
| Quantos pedidos entraram no mês? | Entradas por mês, com janela e definição |
| Quantos estavam por decidir? | Saldo pendente na data de corte |
| Quantos foram concluídos? | Decisões ou conclusões no período, com definição |
| Quantos pedidos foram apresentados por cidadãos de determinado país? | Pedidos por nacionalidade do requerente, com período e regra para dupla nacionalidade |
| Quanto demora a minha via? | Prazos comparáveis da modalidade ou dados de tempo até decisão, além da informação individual |

Para o recorte por país, confirme se o campo é nacionalidade, país de nascimento, residência ou posto de entrega. Uma tabela sobre concessões por nacionalidade descreve outro universo que o das entradas ou da carteira pendente. Se a fonte não publica a definição ou o período, registe o limite antes de comparar com outra publicação.

Consulta de 11/12/2026: a API de dados.gov.pt não devolveu resultados para «pedidos nacionalidade». O conjunto Eurostat `migr_acq` devolveu 7.187 aquisições de cidadania em Portugal para pessoas de nacionalidade anterior brasileira em 2024, com total de idades e sexos. O indicador mede aquisições, pelo que a pesquisa do recorte de pedidos permanece em aberto. Antes de citar este número como contexto, confirmar a definição da população, a dimensão de idade e o ano de referência. [Eurostat — aquisição de cidadania](https://ec.europa.eu/eurostat/databrowser/view/migr_acq/default/table).

Na revisão final de 11/12/2026, o balanço do IRN respondeu normalmente. Foram confirmadas as entradas, os registos, as recusas, o saldo e a repartição por fundamento. A publicação da Cidadania e Visto atualizada em 08/12/2026 identifica quadros de novembro para o Porto e de outubro para Lisboa. P3 incorporou estes elementos com distinção entre fonte oficial e secundária. Para P9, os pedidos por nacionalidade continuam sem série confirmada.

## Verificação adicional de P9

O Arquivo.pt preserva a publicação da Lusa republicada pelo portal governamental de Cabo Verde. A publicação atribui ao IRN o ranking Brasil, Cabo Verde, Angola, Moldávia e Guiné-Bissau e indica 85.647 entradas no total para 2012 no universo que inclui conservatórias dos registos centrais e consulados. A ordem por nacionalidade é verificável. O texto não publica contagens por país. [Notícia preservada](https://arquivo.pt/wayback/20140909173547id_/https://mdc.gov.cv/index.php/arquivo/299-cabo-verdianos-em-segundo-lugar-dos-que-mais-pedem-nacionalidade-portuguesa).

O relatório de 2023 do Observatório das Migrações separa o total de processos entrados por ano no quadro 14.6 da aquisição de residentes por principais nacionalidades de origem no quadro 14.2. O caderno temático de 2017 também separa a série agregada de entradas dos dados de atribuição e aquisição. Nenhuma destas tabelas confirma as contagens de entradas por nacionalidade procuradas. [Relatório de 2023](https://arquivo.pt/wayback/20240125010258id_/https://www.om.acm.gov.pt/documents/58428/383402/Relatorio+Estatistico+Anual+-+Indicadores+de+Integracao+de+Imigrantes+2023.pdf/a9a05525-889e-4171-8066-6d7217416664) · [Caderno temático de 2017](https://arquivo.pt/wayback/20190423234534id_/https://www.om.acm.gov.pt/documents/58428/440932/Caderno+Estat%C3%ADstico+1+Nacionalidade+FINAL_b.pdf/787fbb3d-d8ea-4daa-922d-5cbefec49ff4).

O conteúdo novo atribui o ranking à fonte jornalística, separa-o do Eurostat e explicita a cobertura necessária para comparar períodos. A cobertura da intenção continua parcial quanto às contagens de pedidos por nacionalidade.

Em 11/12/2026, o proprietário encerrou P9 com a cobertura publicada no [PR #219](https://github.com/souzalrns/viannalegal-site/pull/219). A ausência de contagens verificadas permanece como limite factual da página.
