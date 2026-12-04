# C04.06 · Netos: documentos, apresentação e menoridade

Base `c46211f` (main, depois do #132). A página de requisitos C1 continua a responder a quem tem direito. O checklist C2 resolve a prova documental por geração. C4 resolve a apresentação e o acompanhamento e incorpora C16 na secção sobre viajar a Portugal. C12 resolve a representação do menor, o que muda com a idade e os atos gratuitos.

| Código | Destino | Palavras | Meta |
|---|---|---:|---:|
| C2 | [Checklist de documentos](../../next-app/content/blog/documentos-para-cidadania-portuguesa-netos.mdx) | 2.563 | 2.500 |
| C4 e C16 | [Passo a passo a partir do Brasil](../../next-app/content/blog/como-pedir-cidadania-portuguesa-para-netos.mdx) | 2.536 | 2.500 (C4) |
| C12 | [Pedido de neto menor](../../next-app/content/blog/cidadania-portuguesa-neto-menor-de-idade.mdx) | 1.541 | 1.400 |
| Total | Três páginas novas | 6.640 | 6.400 |

Contagem do corpo e dos títulos, sem metadados, bibliografia e linhas de referência isoladas. A meta de 1.200 de C16 era para uma página autónoma. A pergunta tem secção própria dentro de C4. A página de requisitos existente liga para os três guias.

## Comparação e decisões

- **C2.** Cidadania e Visto e Portal da Justiça. A vantagem é uma lista para conferir a filiação nos três atos e uma sequência de preparação que distingue certidão, referência do assento, legalização e representação.
- **C4.** Cidadania e Visto e guia da Justiça sobre correio. A comparação por canal separa os comprovativos de rastreio, receção, entrada e consulta do processo. O diagnóstico geral sobre a capacidade do IRN ficou fora, com motivo registado. A tabela única de prazos é usada nos locais em que se apresenta o intervalo.
- **C12.** Guia de netos e [página de serviço para menores da Cidadania e Visto](https://www.cidadaniaevisto.com.br/servicos/cidadania-para-neto-menor-de-portugues), Portal da Justiça e Regulamento. As seis perguntas da página de serviço constam do cotejo manual. A estimativa específica de quatro a oito meses do concorrente fica fora do artigo, de acordo com o quadro validado. A representação é tratada segundo os poderes concretos e a situação de quem assina. A dúvida C12-01 ficou para validação da Kathia numa ronda posterior.
- O «sim, sim» refere-se à decisão editorial entre as referências consultadas. Não houve nova exportação do Search Console ou teste de citações por motores de resposta.

## Verificação

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789. A avaliação usa o HTML estático e regista cada trecho, condição, fonte, próximo passo e destino no [ficheiro de evidências](NETOS-REVISAO.json).

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv --mapa docs/planejamento/NETOS-MAPA-COTEJO.csv \
  --revisao docs/planejamento/NETOS-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

Código 0. 31 pontos validados, uma exclusão justificada e três decisões finais. O build local gerou 81 páginas, com o aviso de ESLint ausente localmente. Playwright conferiu as três páginas novas e a página de requisitos em desktop e iPhone 13: respetivos destinos, canónico, sitemap, tabelas, marcadores de prazo e correspondência das perguntas frequentes visíveis com FAQPage.
