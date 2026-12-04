# C04.06 · Elegibilidade dos netos e bisnetos e prova de ascendentes falecidos

Base `c46211f` da main. Quatro rotas verificadas, duas existentes ampliadas e duas novas na Biblioteca Jurídica. O lote foi validado localmente antes de criar a referência no GitHub, para reduzir os eventos que podem criar previews Vercel.

| Código | Destino | Palavras | Meta da página |
|---|---|---:|---:|
| C1 | [Elegibilidade dos netos](../../next-app/content/blog/cidadania-portuguesa-para-netos-o-que-a-lei-exige.mdx) | 3.505 | 3.500 |
| B7/C8 | [Pai, mãe ou avô falecido](../../next-app/content/blog/cidadania-portuguesa-para-quem-tem-pai-falecido.mdx) | 1.614 | 1.600 |
| D1 | [Elegibilidade dos bisnetos](../../next-app/content/blog/cidadania-portuguesa-para-bisnetos.mdx) | 3.022 | 3.000 |
| D2 | [Cinco anos de residência legal para bisnetos](../../next-app/content/blog/residencia-legal-bisnetos-portugueses.mdx) | 2.216 | 2.200 |
| Total | Quatro páginas | 10.357 | 10.300 |

Contagem do corpo e dos títulos, sem metadados, bibliografia, avisos e linhas isoladas de referência. C8 fica em B7. D4, D6, D7 e D8 têm respostas e secções em D1. A intenção de preparação a partir do Brasil (D5) está em D2, com encaminhamento para o eventual pedido do progenitor. As metas correspondem às quatro rotas efetivas. A rota de serviço de bisnetos permanece como destino de atendimento. C2, C4, C12 e C16 pertencem ao #133.

## Cotejo e decisões

- C1 cruza o Portal da Justiça e a Cidadania e Visto. Os ganhos foram separar os efeitos de atribuição e aquisição do progenitor, conferir a linha familiar e escolher o primeiro passo antes de pagar por documentos.
- B7/C8 usa a lista de filhos e netos do Portal da Justiça e o gov.pt sobre o registo de óbito. Distingue a obrigação de registar o falecimento de um português no estrangeiro da questão de juntar a certidão ao pedido. A questão 74 permanece aberta quanto à exigência no pedido concreto, sem afirmar uma condição universal.
- D1 separa atribuição a filho ou neto da hipótese de naturalização sujeita a cinco anos de residência legal. A lei distingue os graus e os efeitos dos atos. O artigo aplica a distinção à via do progenitor e à busca do assento.
- D2 distingue a duração da residência, a janela para somar períodos interpolados e a análise posterior. O exemplo de soma parte de períodos de residência legal assumidos e indica o que deve ser confirmado.
- A lista oficial específica de documentos de bisnetos (D3) permanece pendente nas decisões 30 e 31 de `DUVIDAS.md`. A tabela única de prazos foi preservada e não houve nova exportação do Search Console ou teste de recomendações por motores de resposta.

## Verificação

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789.

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv --mapa docs/planejamento/DESCENDENCIA-ELEGIBILIDADE-MAPA-COTEJO.csv \
  --revisao docs/planejamento/DESCENDENCIA-ELEGIBILIDADE-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

Código 0. 40 pontos validados e quatro decisões editoriais «sim, sim» entre as referências consultadas. Build local 80/80, com aviso de ESLint ausente localmente. Playwright confirmou as quatro rotas em computador e iPhone 13, 15 perguntas no FAQPage, marcadores de prazo, dimensões dos quadros, sitemap, canónicos e ligações internas. Capturas revistas.
