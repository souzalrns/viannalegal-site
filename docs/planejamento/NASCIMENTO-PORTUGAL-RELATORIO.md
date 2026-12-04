# C04.06 · Nascimento em Portugal, F1–F5 e A5

Base `c0c8ea2`, merge do #138. Quatro guias novos e expansão de A5 na rota existente com a intenção F2.

| Código | Intenção principal | Palavras/meta |
|---|---|---:|
| F1 | [Nasci em Portugal: como verificar a nacionalidade](../../next-app/content/blog/nasci-em-portugal-sou-portugues.mdx) | 2.222/2.200 |
| F2/A5 | [Três vias originárias, naturalização e transição](../../next-app/content/blog/filhos-nascidos-em-portugal-nova-lei-2026.mdx) | 3.076/3.000 |
| F3 | [Prova do tempo de residência legal do progenitor](../../next-app/content/blog/provar-residencia-legal-pais-filho-nascido-portugal.mdx) | 1.615/1.600 |
| F4 | [Naturalização de menor e escolaridade](../../next-app/content/blog/naturalizacao-menor-nascido-portugal-escolaridade.mdx) | 1.804/1.800 |
| F5 | [Nascimento em Portugal sem outra nacionalidade](../../next-app/content/blog/nascido-portugal-sem-outra-nacionalidade.mdx) | 1.495/1.400 |
| Total | Cinco rotas | 10.212/10.000 |

Em F2/A5 a meta da rota é a de A5, que cobre os 2.500 de F2. A contagem segue o método do lote E1–E6.

## Cotejo e dois «sim»

A [revisão por pergunta](NASCIMENTO-PORTUGAL-REVISAO.json), a [extração do comparador](NASCIMENTO-PORTUGAL-ESTRUTURA.csv) e o [mapa](NASCIMENTO-PORTUGAL-MAPA-COTEJO.csv) preservam 13 verificações, 22 exclusões de âmbito justificadas, código 0 e a decisão de cada artigo. A Cidadania e Visto é a referência principal. DN Brasil e Exame Nacionalidade são as referências complementares, cruzadas com a lei atual, a nota de atualização da Justiça e as instruções dos registos.

| Código | SIM 1 · Superior para a intenção consultada | SIM 2 · Mais apto para referência e citação |
|---|---|---|
| F1 | Distingue a prova do assento, a nacionalidade do progenitor e o registo posterior. | Liga cada finalidade às normas de atribuição, efeitos e prova. |
| F2/A5 | Explica as três alíneas e o percurso de naturalização, com exemplos separados e verificação da transição. | A tabela e os exemplos indicam os factos e fontes que correspondem a cada hipótese. |
| F3 | Reconstrói períodos por progenitor, distingue os marcos e ensina a localizar informação em falta. | Os requisitos do título, janela e apresentação têm a referência precisa e a condição de uso. |
| F4 | Distingue as condições cumulativas da regra anterior e orienta a prova escolar e a revisão da idade. | Identifica as fontes que sustentam inscrição, frequência, idade e gratuitidade. |
| F5 | Permite interpretar o assento, o documento estrangeiro e o registo brasileiro sem generalizar a falta de passaporte. | Liga as menções e condições à lei, ao Regulamento e à prova perante as autoridades competentes. |

A informação da Justiça consultada sobre naturalização de menor ainda mostra alternativas da redação anterior. O guia distingue o texto legal vigente, a orientação de instrução e a transição. Em F5, o procedimento específico do estatuto de apátrida descrito pela Lei n.º 47/2026 é distinguido da atribuição da alínea g).

## Validação

Build 111/111, com aviso de múltiplos lockfiles na deteção da raiz. Dez testes unitários de cotejo aprovados e porta estrita com zero falhas. Playwright conferiu as cinco rotas em computador e iPhone 13, com HTTP, metadados, BlogPosting, FAQs visíveis, ligações internas, canónicos, sitemap e largura.

O próximo bloco e os comandos ficam em [CONTINUIDADE-EDITORIAL.md](../CONTINUIDADE-EDITORIAL.md).
