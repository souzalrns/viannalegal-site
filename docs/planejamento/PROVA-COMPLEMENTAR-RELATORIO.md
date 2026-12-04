# C04.06 · Identificação, casamento dos pais, documentos estrangeiros e arquivos

Base `fb5dce0`. Quatro páginas novas. O pilar A6 encaminha para identificação, casamento dos pais e legalização por país. O guia de certidões portuguesas encaminha para o catálogo e para os serviços de pesquisa do arquivo. O artigo de apostila no Brasil conserva a sua intenção própria.

| Peça | Destino | Palavras | Meta |
|---|---|---:|---:|
| H17 | [Identificação do requerente](../../next-app/content/blog/documento-de-identificacao-para-cidadania-portuguesa.mdx) | 1.509 | 1.500 |
| H19 | [Certidão de casamento dos pais](../../next-app/content/blog/casamento-dos-pais-na-cidadania-portuguesa.mdx) | 1.511 | 1.500 |
| H20 | [Documentos de outros países](../../next-app/content/blog/documentos-estrangeiros-para-cidadania-portuguesa.mdx) | 1.509 | 1.500 |
| H21 | [Busca em arquivos portugueses](../../next-app/content/blog/busca-de-documentos-em-arquivos-portugueses.mdx) | 2.035 | 2.000 |
| | Total | 6.564 | 6.500 |

Contagem do corpo até ao aviso e à bibliografia, com títulos e rótulos de links, sem metadados, URLs e linhas isoladas que citam fontes. Os destinos são novos. As páginas do pilar já cobriam parte dos temas.

## Comparação e decisão

Quatro páginas da Cidadania e Visto foram comparadas com fontes primárias. O [registo por pergunta](PROVA-COMPLEMENTAR-REVISAO.json) identifica a secção, o fundamento, o próximo passo e o ganho de cada artigo. O «sim, sim» documenta a escolha editorial para estas intenções nas páginas consultadas.

- H17 distingue a validade brasileira e a forma que o canal português admite. A confirmação de documento legível preserva a opção do projeto sem introduzir uma idade máxima de emissão de RG.
- H19 distingue o casamento que explica um nome, a prova de filiação e a transcrição em Portugal. As formalidades para a situação concreta dependem da via e das provas.
- H20 acrescenta a decisão por jurisdição e finalidade, incluindo a dispensa europeia, o percurso consular e a verificação de língua e certificação.
- H21 preserva a busca ampla em H8 e desenvolve o fluxo arquivo, fundo, livro, folha e pedido. Os custos e prazos de arquivo são verificados com a entidade responsável.

Não houve exportação nova do Search Console ou medição de citações por motores de resposta.

## Reproduzir a verificação

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789. A avaliação usa o HTML das rotas estáticas e os trechos presentes em cada secção.

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/PROVA-COMPLEMENTAR-MAPA-COTEJO.csv \
  --revisao docs/planejamento/PROVA-COMPLEMENTAR-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

Código 0. Das 30 verificações, 26 retomam perguntas extraídas das páginas comparadas, incluindo remissões, e quatro complementam o cotejo com pontos de conteúdo. O build da base deste PR gerou 79/79 páginas, com o aviso existente de ESLint ausente localmente. Playwright conferiu em computador e telemóvel a abertura, canónico, sitemap, largura dos quadros, destinos internos e as oito perguntas frequentes visíveis idênticas ao FAQPage.
