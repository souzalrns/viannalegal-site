# Cotejo editorial A9–A10 · 03/12/2026

**Veredito. Sim, recomendaria as duas páginas como referência para as suas perguntas principais.** Primeiro comparei o corpo, as tabelas e as FAQs da Cidadania e Visto. Em seguida consultei referências alternativas e confrontei as respostas com legislação e instruções oficiais. As duas decisões por artigo e os trechos que as sustentam estão no [registo completo](A9-A10-REVISAO.json).

| Página | Pergunta principal e ganho verificado | Palavras no cotejo / meta orientadora |
|---|---|---:|
| A9 · Lei da Nacionalidade anotada | Qual artigo resolve o meu caso? Índice para as disposições, distinção dos dois arts. 7.º, prova da pendência, efeitos do registo e duas datas relevantes no caso de nascimento em Portugal. | 3.646 / 5.000 |
| A10 · Cidadania a partir do Brasil | Onde posso apresentar e preciso comparecer? Quadro de canais, confirmação da circunscrição e do ato, diferença entre procuração e presença, momento da submissão eletrónica e checklist para encomendar certidões. | 1.735 / 3.500 |

As metas de extensão continuam aplicáveis à evolução do catálogo. No A9, a notícia sobre a reforma responde pelo que mudou, o guia principal pela escolha geral da via e a lei anotada pela interpretação de artigos. No A10, a página responde pela logística a partir do Brasil. Documentos, prazos, custos e critérios das vias têm ligação para as respetivas páginas principais. A chamada de contacto é contextual e indica que informação levar para uma avaliação.

## Cobertura e decisões de escopo

- **A9.** Oito perguntas do concorrente e um ponto adicional, sobre os dois arts. 7.º. A ligação do concorrente para submissão do pedido fica dispensada neste artigo: a intenção é consultar e interpretar a lei. Cotejo com a [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/nova-lei-nacionalidade-portuguesa-2026), o [Exame Nacionalidade](https://examenacionalidade.pt/br/guia/nova-lei-da-nacionalidade-2026) e o [Diário da República](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).
- **A10.** Seis perguntas de nacionalidade e dois pontos adicionais, sobre presença na declaração e contratação de mandatário. Vistos ficam fora do escopo de nacionalidade. Para identificar postos sem sede própria, o guia orienta pela circunscrição e pelo ato. O concorrente dá exemplos e uma tabela mais extensa. A lista local de jurisdições e agendamento permanece em A10-JUR-01 até ser possível ler o quadro primário do MNE e conferir os postos. A reforma foi confirmada na publicação do Governo e no Cloud Browser. Cotejo com a [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/consulados-portugueses-no-brasil), o [Exame Nacionalidade](https://examenacionalidade.pt/br/guia/como-pedir-a-nacionalidade-portuguesa) e o [Governo de Portugal](https://portugal.gov.pt/pt/gc25/comunicacao/noticias/governo-conclui-reforma-da-rede-consular-portuguesa-no-brasil).
- **Perguntas internas.** O A9 trata Q004 (lei aplicável e prova) e Q006–Q008 (netos, bisnetos e língua). O A10 trata Q002 (preparação e viagem), Q013 (apostila), Q016–Q018 (consulta do estado, mandatário e pedido fora de Portugal). Os prazos remetem para a tabela única.
- **Visibilidade.** As respostas estão em HTML, com fontes junto aos trechos e FAQPage correspondente ao texto visível. O mérito comparativo foi avaliado entre as páginas consultadas. Posição em pesquisas e citações efetivas por IA ficam por medir quando a versão estiver pública.

## Validação

Base `63e346f` da `main` e CSV do artefacto `15562910789`. **Código 0** com 17 respostas validadas e uma exclusão justificada. Higiene sem alertas nas duas páginas, incluindo marcadores, correspondência de FAQ, ligações internas e promessas. O build gerou 74/74 páginas e manteve o aviso de ESLint ausente.

```bash
npm --prefix next-app run build
TZ=Europe/Lisbon python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/A9-A10-MAPA-COTEJO.csv \
  --revisao docs/planejamento/A9-A10-REVISAO.json \
  --html-dir next-app/.next/server/app \
  --maximo 0 --saida relatorio.md
```

Playwright com Chromium a 1.440 px e em viewport de iPhone 13. As duas páginas devolveram HTTP 200. Confirmei 12 FAQs visíveis com texto e ordem correspondentes no JSON-LD, quadros sem transbordamento, navegação para os destinos internos e os 11 atalhos de A9, com os títulos abaixo do cabeçalho fixo. Os quadros foram inspecionados nas duas larguras.
