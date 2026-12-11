# P8 e P10 · Cronologia e retificação

| Código | Rota | Palavras / meta |
| --- | --- | ---: |
| P8 | [Lei da Nacionalidade anotada](../../next-app/content/blog/lei-da-nacionalidade-anotada-artigos-principais.mdx) | 3784 / 2200 |
| P10 | [Lei Orgânica n.º 1/2026](../../next-app/content/blog/lei-organica-1-2026-nacionalidade-portuguesa-o-que-mudou.mdx) | 1946 / 900 |

**P8 · SIM 1.** A tabela cronológica distingue publicação, entrada em vigor, retificação e aprovação de regulamentação. **SIM 2.** A secção associa a data ao ato que deve ser consultado e encaminha para prova de pendência e base legislativa. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/nova-lei-nacionalidade-portuguesa-2026) · [Exame Nacionalidade](https://examenacionalidade.pt/br/guia/nova-lei-da-nacionalidade-2026) · [Lei Orgânica n.º 1/2026](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).

**P10 · SIM 1.** A página compara a versão inicial e a retificada do n.º 11, com a data e a remissão para a al. f). **SIM 2.** A resposta é extraível com a norma, os termos da correção e a fonte oficial próxima. A avaliação é editorial e circunscrita à dúvida sobre a retificação. [Declaração de Retificação n.º 17/2026/1](https://diariodarepublica.pt/dr/detalhe/declaracao-retificacao/17-2026-1123539997).

O build e o cotejo passaram. O Playwright aprovou as duas rotas em computador e iPhone 13. P1, P4 e P5 conservam a avaliação individual pendente na rota partilhada.

```sh
npm --prefix next-app run build
python scripts/cotejo/lacunas.py --csv docs/planejamento/CRONOLOGIA-RETIFICACAO-ESTRUTURA.csv \
  --mapa docs/planejamento/CRONOLOGIA-RETIFICACAO-MAPA-COTEJO.csv \
  --revisao docs/planejamento/CRONOLOGIA-RETIFICACAO-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-cronologia.md
```
