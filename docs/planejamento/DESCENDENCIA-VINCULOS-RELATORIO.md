# C04.06 · Vínculo efetivo, perda e escolha entre filho e neto

Base `c46211f` da main. Três rotas existentes foram ampliadas. As intenções C6 e C13 têm secções próprias nas páginas responsáveis pelo mesmo problema. C1 continua a responder à elegibilidade dos netos e os documentos e canais ficam nos destinos do lote #133.

| Código | Destino | Palavras | Meta da página |
|---|---|---:|---:|
| C3 | [Vínculo efetivo](../../next-app/content/blog/vinculo-efetivo-como-comprovar.mdx) | 2.814 | 2.800 |
| C5 + C6 | [Perda da nacionalidade e naturalização do avô no Brasil](../../next-app/content/blog/cidadania-portuguesa-para-quem-tem-avo-que-perdeu-a-nacionalidade.mdx) | 2.036 | 2.000 |
| C14 + C13 | [Escolha entre filho e neto](../../next-app/content/blog/filho-vs-neto-diferencas-no-processo-de-cidadania-portuguesa.mdx) | 1.542 | 1.500 |
| Total | Três rotas existentes | 6.392 | 6.300 |

Contagem do corpo e dos títulos, sem metadados, bibliografia, aviso e linhas isoladas de referência. C6 e C13 tinham metas próprias caso fossem artigos autónomos. As perguntas foram incorporadas nos destinos indicados por coincidência de intenção.

## Cotejo e decisão

- **C3.** Cidadania e Visto e Portal da Justiça. A página distingue os parâmetros de netos (c a h), os de oposição (c a i), o alcance da presunção de língua e os passos para conferir a instrução aplicável antes de pagar por uma prova.
- **C5 + C6.** Cidadania e Visto, MJSP e Diário da República. A página separa a certidão brasileira, a confirmação do registo de perda em Portugal e a análise dos efeitos. A dúvida 76 sobre aplicação intergeracional continua em aberto.
- **C14 + C13.** Cidadania e Visto e Portal da Justiça. A página separa a atribuição de origem da aquisição, com exemplo de irmãos nascidos antes e depois do registo. O texto indica a hipótese própria do art. 2.º para menor ou maior acompanhado que careça de representação.

A conferência do art. 6.º, n.º 10, revelou que o checklist do PR #133 exigia indevidamente naturalidade além da nacionalidade. O texto foi corrigido nesse PR em `cb01c4c`. O build e o cotejo do #133 voltaram a passar, com 31 verificações.

## Verificação

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789.

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv --mapa docs/planejamento/DESCENDENCIA-VINCULOS-MAPA-COTEJO.csv \
  --revisao docs/planejamento/DESCENDENCIA-VINCULOS-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

Código 0. 28 pontos validados e três decisões finais «sim, sim» entre as referências consultadas. Não houve nova exportação do Search Console ou teste de recomendações por motores de resposta. Build local 78/78, com o aviso preexistente de ESLint ausente localmente. Playwright confirmou as três rotas em computador e iPhone 13, as dez perguntas no FAQPage, marcadores de prazo, dimensões dos quadros, sitemap, canónicos e ligações internas. Capturas revistas.
