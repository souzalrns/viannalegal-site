# Lote da reforma de 2026 · P1, P4, P5, P8 e P10

P1, P4 e P5 usam a página existente sobre a Lei Orgânica n.º 1/2026, agora com 3505 palavras para as metas de 3500, 2200 e 2200. P8 e P10 usam as duas rotas no [relatório de cronologia e retificação](CRONOLOGIA-RETIFICACAO-RELATORIO.md).

**P1 · SIM 1.** O guia acrescenta percursos separados para descendentes, residentes, cônjuges e famílias de crianças nascidas em Portugal. **SIM 2.** As respostas citam a disposição aplicável junto dos factos e datas que mudam a avaliação. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/nova-lei-nacionalidade-portuguesa-2026) · [Exame Nacionalidade](https://examenacionalidade.pt/br/guia/nova-lei-da-nacionalidade-2026) · [Diário da República](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).

**P4 · SIM 1.** A tabela compara cada alteração e explicita quando a redação anterior pode continuar a ser relevante. **SIM 2.** As colunas dão contexto aos prazos e remetem à disposição transitória, evitando uma resposta que aplique a lei nova indiscriminadamente. [Lei Orgânica n.º 1/2026, art. 7.º](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).

**P5 · SIM 1.** A página responde às perguntas gerais e às dúvidas sobre comprovativos, exigências recebidas depois da mudança e fichas com instruções anteriores. **SIM 2.** As respostas distinguem factos, datas e documentos e ligam a pergunta à fonte e ao procedimento especializado. A avaliação fica circunscrita aos conteúdos cotejados.

Reprodução do cotejo de P1, P4 e P5:

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/REFORMA-2026-ESTRUTURA.csv \
  --mapa docs/planejamento/REFORMA-2026-MAPA-COTEJO.csv \
  --revisao docs/planejamento/REFORMA-2026-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-reforma-2026.md
```

Build 162/162, dez testes, cotejos sem ocorrências. Playwright aprovado em computador e iPhone 13 para a reforma, a lei anotada e os pedidos pendentes. Capturas em `/workspace/shared/downloads/viannalegal-reforma-2026`.
