# Auditoria do levantamento de concorrência — estado verificado em 14/12/2026

Origem: o GPT (autor do levantamento C04 e dos artigos) respondeu por escrito às perguntas do Luiz; a resposta foi conferida contra o repositório. Esta página regista só o que se confirma e o que continua em aberto. Complementa o `PROJETO-EXECUTIVO-PORTAL.md` (C04.05, C04.06, D05) e a medição de 14/12 (`CATALOGO-ACHADOS-2026-12-14.md`, secção F).

## 1. Confirmado no repositório

| Item | Evidência |
|---|---|
| Inventário da Cidadania e Visto (559 URLs: 475 do blog, 51 serviços, 31 institucionais, 3 depoimentos; 02/12/2026) | `INVENTARIO-CIDADANIA-E-VISTO.csv`, PR #81 |
| 466 artigos encaminhados para destino (103 por grupos, 59 por intenção, 124 pela fila ambígua, 180 por tema) | `COTEJO-CONCORRENTE-*.md`, `MATRIZ-EXECUCAO-C04-06.md`, PR #81–#101 (fecho no #101) |
| Cotejo de documentos, custos e prazos (A6–A8) | PR #119 (merge) |
| Calculadora de documentos e custos | PR #126 (merge) |
| Ensaio de lacunas do guia principal | PR #107 (merge; título real: «A1 — Registar o ensaio de lacunas do guia principal») |
| Finalização do guia de nacionalidade para brasileiros | PR #113 (merge) |
| Medição em buscas do Google (8 pesquisas, Cidadania e Visto e Cidadania Já, mapa de escritórios do Porto) | Catálogo de 14/12, secção F |

## 2. Não confirmado ou em contradição

- PR #112 («Exigir evidências no cotejo com a Cidadania e Visto») **não foi integrado** (merged=false).
- «Cainé Advogados» não aparece em nenhum ficheiro do repositório: a análise, se existiu, ficou só na conversa.
- «84 artigos» da Cidadania e Visto (relato de 02/12): o inventário no repositório tem 466–475. Prevalece o inventário.
- «Exame Nacionalidade» como referência do guia (#113): citado no projeto executivo; sem relatório próprio.

## 3. Em aberto (confirmado pelo GPT e pelo repositório)

| Item | Estado |
|---|---|
| 51 páginas de serviço e 31 institucionais da Cidadania e Visto | Não cruzadas individualmente (só 2 serviços citados em relatórios). Prioridade baixa: o Projeto-Mestre manda as páginas de serviço corresponderem aos serviços que a Kathia presta |
| Levantamento de conteúdo de Cidadania Já, Eurodicas, Golden Portugal, PRA, LVP e escritórios do Porto | Não feito (só a medição de 14/12 no Google) |
| D05 — teste de 50 perguntas (Google, ChatGPT, Gemini, Claude, Perplexity) | Não feito |
| Decisão formal, ferramenta a ferramenta, sobre o que copiar da Cidadania e Visto | Não registada |
| Ferramentas do Projeto-Mestre sem equivalente nas rotas do site | Glossário com busca, calculadora de datas, verificador de erros de nome, alerta por e-mail de mudanças na lei |

## 4. Ordem proposta

1. D05 (benchmark das 50 perguntas): o único item que o Projeto-Mestre exige e que não existe.
2. Levantamento de conteúdo da Cidadania Já e da Eurodicas (as que aparecem nas buscas genéricas).
3. Decisão ferramenta a ferramenta (glossário, calculadora de datas) com a Kathia.
4. Páginas de serviço e institucionais da Cidadania e Visto: só se algum serviço novo for equacionado.
