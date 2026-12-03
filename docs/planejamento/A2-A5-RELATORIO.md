# Cotejo editorial A2–A5 · 03/12/2026

A leitura começou na página correspondente da Cidadania e Visto em todos os cinco casos. Depois foram consultadas a alternativa indicada no [registo completo](A2-A5-REVISAO.json) e as fontes jurídicas e administrativas primárias. Os critérios de mérito face às páginas consultadas e de recomendação constam do mesmo registo.

| Artigo | Veredito editorial | Evidência decisiva |
|---|---|---|
| A2 · [Netos de portugueses](../../next-app/content/blog/cidadania-portuguesa-para-netos-o-que-a-lei-exige.mdx) | Recomendaria como referência. | Distingue a presunção de língua das demais provas e mostra que certidão procurar em cada geração. |
| A2 · [Comparação entre filho, neto e bisneto](../../next-app/content/blog/filho-vs-neto-diferencas-no-processo-de-cidadania-portuguesa.mdx) | Recomendaria como referência. | Cruza as três datas que podem alterar a via e preserva os artigos próprios para filiação, requisitos de netos e serviço de bisnetos. |
| A3 · [Casamento e união estável](../../next-app/content/blog/cidadania-portuguesa-por-casamento-ou-uniao-de-facto.mdx) | Recomendaria como referência. | Distingue o patamar de entrada da regra de oposição, a transcrição do casamento e a decisão judicial da união. |
| A4 · [Naturalização por residência](../../next-app/content/blog/naturalizacao-por-residencia-nacionalidade-portuguesa-o-que-a-lei-exige.mdx) | Recomendaria como referência. | Exemplo de períodos interpolados, cronologia documental e tratamento distinto da pendência da nacionalidade e do protocolo de residência. |
| A5 · [Filhos de estrangeiros nascidos em Portugal](../../next-app/content/blog/filhos-nascidos-em-portugal-nova-lei-2026.mdx) | Recomendaria como referência. | Distingue as alíneas e), f) e g), o nascimento do pedido e a revogação da via específica dos pais. |

## Escopo e fontes

O mapa preserva os URLs do portal. O artigo comparativo resolve a escolha entre vias. As listas especializadas continuam nos seus responsáveis. Os prazos mantêm a fonte única e a compilação é rotulada como indicativa. O quadro originário do IRN continua em A1-IRN-01. Não foram atribuídos prazos da via de filhos de portugueses a filhos de estrangeiros nascidos em Portugal.

As páginas foram concentradas em decisões demonstráveis. A conciliação geral de descendência A2 e as metas orientadoras de expansão dos pilares A3–A5 continuam a constar do Projeto Executivo. Resultados de procura e elementos de cobertura em cada referência são auditáveis no JSON. O Modelo 1D para maiores e a indicação da certidão do interessado foram conferidos e registados em `DUVIDAS.md`.

## Verificação

Base `8e7e125` da `main`. Extração do artefacto `15562910789` e leitura pública em 03/12/2026. **Código 0** no lote, com 36 perguntas da extração, cinco pontos complementares e cinco decisões aprovadas. Build 74/74 com aviso de ESLint ausente.

```bash
cd next-app && npm run build
cd ..
TZ=Europe/Lisbon python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/A2-A5-MAPA-COTEJO.csv \
  --revisao docs/planejamento/A2-A5-REVISAO.json \
  --html-dir next-app/.next/server/app \
  --elementos 'Kathia Vianna' --maximo 0 --saida relatorio.md
```

Playwright, em computador e telemóvel, confirmou um H1 por artigo, 19 perguntas coincidentes com o FAQPage, marcadores resolvidos, quadros sem transbordamento horizontal e destinos internos com resposta 200. Capturas dos quadros inspecionadas nos dois tamanhos. O guia geral e o artigo de filhos também passaram as verificações de regressão (10/10 e 5/5 perguntas).
