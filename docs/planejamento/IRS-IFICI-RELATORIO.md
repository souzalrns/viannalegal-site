# M3 · IRS e IFICI para novos cidadãos portugueses

A rota existente tem 2204 palavras para a meta de 2200. O guia distingue nacionalidade, residência fiscal, origem dos rendimentos e elegibilidade para o IFICI.

**SIM 1.** A Cidadania e Visto aponta formalidades nos dois países. O guia fiscal da PwC explica o regime e a tributação. M3 acrescenta um percurso para quem se muda do Brasil, com provas de morada e presença, cronologia de mudança, verificação do empregador e impacto de inscrição tardia. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [PwC — guia fiscal](https://www.pwc.pt/pt/pwcinforfisco/guia-fiscal/2026/irs.html).

**SIM 2.** As respostas citáveis identificam o artigo e a condição aplicável. O texto diferencia a residência pelos dias de presença e o critério de habitação, e separa o benefício dos rendimentos elegíveis das restantes rubricas. [Código do IRS, art. 16.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs16.aspx) · [EBF, art. 58.º-A](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/bf_rep/Pages/EBF58A.aspx).

O build e os dez testes passaram. Cotejo estrito sem ocorrências. Playwright aprovado em M3 e no guia de mudança para Portugal, em computador e iPhone 13. Primeiras dobras inspecionadas nos dois perfis.

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/IRS-IFICI-ESTRUTURA.csv \
  --mapa docs/planejamento/IRS-IFICI-MAPA-COTEJO.csv \
  --revisao docs/planejamento/IRS-IFICI-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-m3.md
npm --prefix next-app start -- -p 3126
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3126 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-m3-capturas \
  --rota /blog/beneficios-fiscais-para-novos-cidadaos-portugueses \
  --rota /blog/mudar-para-portugal-depois-da-cidadania
```
