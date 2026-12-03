# C04.06 · Formalidades dos documentos

Base 94c2db8, com o #127 integrado. A nova página H3 concentra a decisão de apostilar no Brasil, a conferência e os erros do ato. H15 mantém a intenção de formatos e aponta para H3. A6 encaminha pelo tipo de prova, H4 pela tradução, H5 pelos antecedentes e H7 pela data e prazo. As rotas das páginas revistas foram preservadas.

| Peça | Destino | Antes | Depois | Meta |
|---|---|---:|---:|---:|
| H3 | [Apostila de Haia para cidadania portuguesa](../../next-app/content/blog/apostila-de-haia-para-cidadania-portuguesa.mdx) | 0 | 2.221 | 2.200 |
| H4 | [Tradução certificada e juramentada](../../next-app/content/blog/traducao-juramentada-de-documentos-para-cidadania-portuguesa.mdx) | 504 | 2.103 | 2.000 |
| H5 | [Antecedentes criminais](../../next-app/content/blog/como-obter-a-certidao-de-antecedentes-criminais-para-portugal.mdx) | 686 | 2.575 | 2.500 |
| H7 | [Validade dos documentos](../../next-app/content/blog/prazo-de-validade-dos-documentos-na-cidadania-portuguesa.mdx) | 395 | 2.220 | 2.200 |
| | Total | 1.585 | 9.119 | 8.900 |

A contagem usa o corpo até ao aviso e à bibliografia, inclui títulos e rótulos de links e exclui metadados, URLs e linhas isoladas de fontes.

## Comparação e decisão

Foram usadas três páginas da Cidadania e Visto em quatro comparações, com separação de intenções para os temas de tradução e validade que o concorrente trata na mesma página de documentos. As alternativas consultadas foram as orientações do CNJ, as instruções de tradução do IRN e os serviços gov.br e gov.pt. A [avaliação por intenção](FORMALIDADES-REVISAO.json) identifica a fonte, a resposta, o próximo passo e o ganho de cada artigo estritamente avaliado.

A cobertura estadual de preços do concorrente continua mais ampla. A H3 usa a regra oficial da rubrica e a calculadora da A7, que aceita um orçamento da serventia. H4 separa dispensa, certificação e legalização por país e finalidade. H5 distingue o emissor brasileiro da lista oficial portuguesa e explica o que fazer quando a emissão falha. H7 mantém a referência prática de 12 meses e distingue validade de documentos, códigos e data da apresentação. O «sim, sim» é a seleção editorial para estes usos nas páginas consultadas. Dados atuais de Search Console ou de citações por motores de resposta não foram medidos.

## Reproduzir a verificação

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789. A avaliação usa o HTML das rotas estáticas e os trechos presentes em cada secção.

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/FORMALIDADES-MAPA-COTEJO.csv \
  --revisao docs/planejamento/FORMALIDADES-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

Código 0. Das 35 verificações, 30 vêm das perguntas do CSV e 5 de leitura complementar. Build 75/75 com o aviso existente de ESLint ausente localmente. Playwright conferiu em computador e telemóvel a abertura, canónico, sitemap, largura dos quadros e links internos dos artigos. As 18 perguntas visíveis correspondem ao FAQPage. A página A6, com oito perguntas adicionais, também foi verificada como destino e origem de ligações.
