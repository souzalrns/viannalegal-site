# C04.06 · Antecedentes no exterior, manuscritos e pesquisa genealógica

Base `fb5dce0`. As intenções foram separadas por tarefa. H5 continua a responder sobre os antecedentes do Brasil e o efeito jurídico das condenações. H6 responde sobre a preparação de certificados de mais países. H8 concentra a localização e emissão da certidão, incluindo a procura do registo do avô (C9). H22 resolve a descoberta da freguesia e a identificação do antepassado. H14 começa com o manuscrito já localizado. A operação de pedir pesquisa, reprodução ou certidão a um arquivo permanece no guia H21 do PR #131.

| Código | Destino | Palavras | Meta |
|---|---|---:|---:|
| H6 | [Antecedentes de outros países](../../next-app/content/blog/antecedentes-criminais-de-outros-paises-para-cidadania-portuguesa.mdx) | 1.557 | 1.500 |
| H14 | [Leitura de registos manuscritos](../../next-app/content/blog/como-ler-registos-antigos-manuscritos-portugueses.mdx) | 1.875 | 1.800 |
| H22 | [Pesquisa genealógica em Portugal](../../next-app/content/blog/pesquisa-genealogica-em-portugal.mdx) | 2.593 | 2.500 |
| C9 + H8 | [Certidão portuguesa e procura do assento do avô](../../next-app/content/blog/como-buscar-certidoes-portuguesas-portugal.mdx) | 3.018 | 2.500 (H8) |

Contagem do corpo e dos títulos, sem metadados, bibliografia, linhas de fonte isoladas ou aviso. Os três textos novos somam 6.025 palavras para 5.800 previstas. As 2.200 palavras do código C9 são a meta original de uma peça isolada. A intenção foi incorporada na rota H8, com secção própria e links para a descoberta da freguesia e a leitura do manuscrito.

## Cotejo e limites

- H6 parte da Cidadania e Visto e da lista oficial para netos. Acrescenta uma ficha de naturalidade, nacionalidade e residência, a sequência de preparação e duas referências de autoridades estrangeiras como exemplos de emissão. A emissão do FBI ou do ACRO é uma informação sobre o emissor, com confirmação do documento concreto junto do destinatário português.
- H14 parte do guia da Cidadania e Visto sobre o FamilySearch e dos critérios de transcrição documental da Universidade do Minho. Explora a comparação da mesma mão, a leitura de abreviaturas, as datas e a distinção entre transcrição e prova. Quatro perguntas estritamente relativas ao catálogo de uma plataforma foram justificadas individualmente no [registo](PROVA-ESPECIAL-REVISAO.json).
- H22 parte do guia da Cidadania e Visto sobre encontrar antepassados e da base do CEPESE. Acrescenta uma pesquisa reproduzível a partir de documentos brasileiros, a distinção entre concelho e freguesia na base de passaportes, a comparação de homónimos e a documentação de resultados negativos. A página remete para a tabela única de prazos do portal.

O «sim, sim» incide sobre a melhor escolha editorial entre as referências consultadas para cada intenção. Não foi feita uma nova exportação do Search Console ou medição de citações por motores de resposta. As páginas novas estão na Biblioteca Jurídica.

## Reproduzir o cotejo

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789.

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/PROVA-ESPECIAL-MAPA-COTEJO.csv \
  --revisao docs/planejamento/PROVA-ESPECIAL-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

O build local gerou 78 páginas. O cotejo terminou com código 0 e verificou 25 pontos, incluindo respostas por remissão. As quatro perguntas de plataforma justificadas não contam entre os 25 pontos. O Playwright verificou as três páginas novas e a rota de certidões em desktop e iPhone 13: carregamento, canónico, sitemap, tabelas, ligações internas e correspondência das perguntas visíveis com FAQPage.
