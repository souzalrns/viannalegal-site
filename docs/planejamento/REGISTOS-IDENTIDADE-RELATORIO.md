# C04.06 · Registos portugueses e prova de identidade

Base `fb5dce0`. Quatro páginas novas em destinos próprios. H9 cobre consulta por código, H11 alteração de um registo português, H12 prova da continuidade entre nomes e H18 óbito na cidadania. A busca de certidões conserva o seu destino e remete ao guia de consulta e ao guia de óbito. A retificação brasileira remete à portuguesa e à conferência da identidade.

| Peça | Destino | Palavras | Meta |
|---|---|---:|---:|
| H9 | [Certidão online de registo civil](../../next-app/content/blog/certidao-online-de-registo-civil-portugues.mdx) | 1.525 | 1.500 |
| H11 | [Retificação em Portugal](../../next-app/content/blog/retificar-registo-civil-portugues.mdx) | 1.826 | 1.800 |
| H12 | [Divergências de nome](../../next-app/content/blog/divergencias-de-nome-na-cidadania-portuguesa.mdx) | 1.811 | 1.800 |
| H18 | [Certidão de óbito](../../next-app/content/blog/certidao-de-obito-para-cidadania-portuguesa.mdx) | 1.418 | 1.400 |
| | Total | 6.580 | 6.500 |

Contagem do corpo até ao aviso e à bibliografia, com títulos e rótulos de links, sem metadados, URLs e linhas isoladas que citam fontes. Os quatro destinos novos tinham zero palavras. Os guias existentes tratavam em síntese vários conceitos retomados.

## Comparação e decisão

Foram lidas quatro páginas da Cidadania e Visto em quatro comparações. As alternativas consultadas foram os serviços da Justiça, as portarias sobre certidão online, o Código do Registo Civil e a lista oficial de documentos para netos. A [revisão por pergunta](REGISTOS-IDENTIDADE-REVISAO.json) indica a secção, o fundamento e o ganho de cada artigo. O «sim, sim» documenta a escolha editorial para estas intenções nas páginas consultadas.

- H9 confirma que o regime antigo foi revogado, que o nascimento e o casamento dão acesso à versão registada à data de emissão por seis meses, e que o óbito tem acesso sem limite de prazo e informação atualizada. A página antiga do gov.pt sobre certidão permanente ainda descreve a Portaria de 2010. O resumo de serviços do IRN ainda indica seis meses para o óbito. Prevalecem a Portaria n.º 265/2023 e o serviço atual da Justiça.
- H11 distingue erro de emissão, erro no assento e erro no título estrangeiro. As rubricas foram conferidas no RERN, e a via da retificação foi cruzada com os arts. 92.º a 95.º do Código.
- H12 dá uma cronologia reproduzível e distingue mudança documentada de uma diferença que impede a identificação. A aceitação de um caso concreto continua a depender da prova.
- H18 distingue prova de filiação, documentos de apoio e o registo em Portugal de óbito de português ocorrido no estrangeiro. A exigência no pedido de nacionalidade continua a depender da via ou de comunicação concreta.

Não houve exportação nova do Search Console ou medição de citações por motores de resposta.

## Reproduzir a verificação

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789. A avaliação usa o HTML das rotas estáticas e os trechos presentes em cada secção.

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/REGISTOS-IDENTIDADE-MAPA-COTEJO.csv \
  --revisao docs/planejamento/REGISTOS-IDENTIDADE-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

Código 0. Das 30 verificações, 26 retomam perguntas extraídas das páginas comparadas e quatro complementam o cotejo com pontos de conteúdo. O build da base deste PR gerou 79/79 páginas, com o aviso existente de ESLint ausente localmente. Playwright conferiu em computador e telemóvel a abertura, canónico, sitemap, largura dos quadros, destinos internos e as oito perguntas frequentes visíveis idênticas ao FAQPage.
