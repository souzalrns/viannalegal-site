# B11 e B12 · Adoção e perda da nacionalidade do progenitor

| Intenção | Contagem / meta | Destino |
| --- | ---: | --- |
| B11 · Filho adotado por português | 1405 / 1400 | [Adoção](../../next-app/content/blog/cidadania-portuguesa-para-adotados-por-portugueses.mdx) |
| B12 · Filho de português que perdeu a nacionalidade | 1852 / 1600 | [Recuperação da nacionalidade](../../next-app/content/blog/readquirir-nacionalidade-portuguesa-perda.mdx) |

**B11 · SIM 1.** Para a dúvida sobre adoção decidida no Brasil, o guia acrescenta a identificação da decisão, da certidão atualizada, do registo português e dos poderes de representação. **SIM 2.** A resposta é citável pela separação entre o ato de adoção e a declaração de nacionalidade, com referência legal e passos para confirmar os efeitos do ato estrangeiro antes de instruir o pedido. [Cidadania e Visto — roteiro pós-aprovação](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Lei da Nacionalidade](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).

**B12 · SIM 1.** A resposta relaciona nascimento, perda e efeitos de eventual recuperação na mesma secção, com caminhos distintos conforme a cronologia. **SIM 2.** A tabela indica a prova decisiva e associa os efeitos históricos às disposições aplicáveis. A avaliação fica circunscrita à dúvida do filho. [Cidadania e Visto — perda da nacionalidade](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Lei da Nacionalidade](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/ADOTADOS-PERDA-FILIACAO-ESTRUTURA.csv \
  --mapa docs/planejamento/ADOTADOS-PERDA-FILIACAO-MAPA-COTEJO.csv \
  --revisao docs/planejamento/ADOTADOS-PERDA-FILIACAO-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-b11-b12.md
```

Build 162/162, dez testes, cotejo estrito sem ocorrências e Playwright aprovado em computador e iPhone 13 para ambas as rotas. Capturas em `/workspace/shared/downloads/viannalegal-adocao-perda`.
