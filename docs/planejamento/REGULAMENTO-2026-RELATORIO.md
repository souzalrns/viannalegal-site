# P2 · O que já foi aprovado na regulamentação da Lei da Nacionalidade

A rota existente tem 1805 palavras para a meta de 1800. O recorte editorial é o que foi aprovado pelo Conselho de Ministros e como verificar se o texto está publicado e produz efeitos. O comunicado foi conferido novamente. A página conserva a data da última busca documentada no Diário da República e não atribui conteúdo ao articulado que o comunicado não contém.

**SIM 1.** A referência concorrente explica a reforma. A página distingue os efeitos da lei e o que depende de publicação e prova regulamentar, com um roteiro para verificar a fonte e exemplos por via. **SIM 2.** As respostas identificam o ato oficial, a data e a condição, incluindo a diferença entre a remissão para requisitos dos netos e a subsistência na via geral. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/nova-lei-nacionalidade-portuguesa-2026) · [Exame Nacionalidade](https://examenacionalidade.pt/br/guia/nova-lei-da-nacionalidade-2026) · [Comunicado oficial de 29/10](https://www.portugal.gov.pt/pt/gc25/governo/comunicados-do-conselho-de-ministros/comunicado-do-conselho-de-ministros-de-29-de-outubro-de-2026).

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/REGULAMENTO-2026-ESTRUTURA.csv \
  --mapa docs/planejamento/REGULAMENTO-2026-MAPA-COTEJO.csv \
  --revisao docs/planejamento/REGULAMENTO-2026-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-regulamento.md
```

Build 162/162, dez testes, cotejo estrito sem ocorrências. Playwright aprovado em computador e iPhone 13 para a regulamentação e o guia da reforma. Capturas em `/workspace/shared/downloads/viannalegal-regulamento`.
