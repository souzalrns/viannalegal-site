# C04.06 · Formato das certidões e procuração

Base `fb5dce0`, com o #128 integrado. Três páginas novas e uma página existente ampliada. A6 encaminha pela via. H1 explica a escolha e emissão da certidão brasileira, H2 a reprodução e os problemas de legibilidade, H15 o suporte e a submissão, H16 a forma e o âmbito dos poderes. A rota anterior de H15 foi preservada.

| Peça | Destino | Antes | Depois | Meta |
|---|---|---:|---:|---:|
| H1 | [Inteiro teor brasileiro](../../next-app/content/blog/certidao-de-inteiro-teor-para-cidadania-portuguesa.mdx) | 0 | 2.535 | 2.500 |
| H2 | [Cópia reprográfica](../../next-app/content/blog/certidao-reprografica-para-cidadania-portuguesa.mdx) | 0 | 1.548 | 1.500 |
| H15 | [Documentos digitais ou físicos](../../next-app/content/blog/documentos-digitais-vs-fisicos-no-processo-de-cidadania-portuguesa.mdx) | 467 | 1.529 | 1.500 |
| H16 | [Procuração para nacionalidade](../../next-app/content/blog/procuracao-para-nacionalidade-portuguesa.mdx) | 0 | 2.216 | 2.200 |
| | Total | 467 | 7.828 | 7.700 |

Contagem do corpo até ao aviso e à bibliografia, com títulos e rótulos de links, sem metadados, URLs e linhas isoladas que citam fontes. Uma página nova tem zero palavras no seu destino inicial; A6 já abordava em síntese vários conceitos reutilizados.

## Comparação e decisão

Foram lidas três páginas da Cidadania e Visto em quatro comparações. O guia concorrente sobre inteiro teor cobre duas intenções. A [avaliação por intenção](FORMATO-MANDATO-REVISAO.json) encaminha cada pergunta para uma resposta única, mantendo a separação entre encomenda e forma de reprodução. Em H15, as perguntas sobre apostila remetem a H3; a resposta própria trata do PDF oficial e dos originais do pedido. Em H16, o diferencial documentado é a distinção entre procuração, assinatura do requerimento, apostila de ato estrangeiro e presença consular. As alternativas consultadas foram as listas oficiais para filhos e netos, o CNJ e o Regulamento da Nacionalidade. O veredito «sim, sim» documenta a escolha editorial para estas intenções nas páginas consultadas.

Os artigos preservam a formulação «se possível» nas listas de filhos e netos. A prática de juntar reprodução e digitada quando a imagem é ilegível foi rotulada. A confirmação de aceitação de ficheiros individuais e as formalidades da assinatura no Brasil continuam dependentes da via e do destinatário. A comparação não inclui uma nova exportação do Search Console ou medição de citações por motores de resposta.

## Reproduzir a verificação

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789. A avaliação usa o HTML das rotas estáticas e os trechos presentes em cada secção.

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/FORMATO-MANDATO-MAPA-COTEJO.csv \
  --revisao docs/planejamento/FORMATO-MANDATO-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

Código 0. Das 49 verificações, 44 retomam perguntas extraídas das páginas comparadas, incluindo as remissões entre destinos, e cinco complementam o cotejo com pontos de conteúdo. O build gerou 78/78 páginas, com o aviso existente de ESLint ausente localmente. Playwright conferiu em computador e telemóvel a abertura, canónico, sitemap, largura dos quadros, destinos internos e as 10 perguntas frequentes visíveis idênticas ao FAQPage. A6 também foi conferida pelas remissões e oito perguntas existentes.
