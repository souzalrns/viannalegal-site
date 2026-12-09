# M4 · IMT e Imposto do Selo ao comprar casa

A rota existente tem 2007 palavras para a meta de 2000.

**SIM 1.** A Cidadania e Visto aborda moradia e situação fiscal após a aprovação. A PwC discrimina as tabelas por finalidade. M4 acrescenta o percurso de compra para quem mora no Brasil, com liquidação, prova para a escritura e tratamento da taxa de não residente e dos requerimentos posteriores. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [PwC — IMT](https://www.pwc.pt/pt/pwcinforfisco/guia-fiscal/2026/imt.html).

**SIM 2.** A resposta por situação e os exemplos identificam a data relevante, a base, a taxa e as condições legais. A taxa de não residente fica junto da hipótese de incidência e das exceções. [CIMT, art. 12.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cimt/Pages/cimt12.aspx) · [CIMT, art. 17.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cimt/Pages/cimt17.aspx) · [CIMT, art. 36.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cimt/Pages/cimt36.aspx).

O build e os dez testes passaram. Cotejo estrito sem ocorrências. A avaliação é editorial e as afirmações jurídicas citam fontes públicas.

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/COMPRA-IMOVEL-ESTRUTURA.csv \
  --mapa docs/planejamento/COMPRA-IMOVEL-MAPA-COTEJO.csv \
  --revisao docs/planejamento/COMPRA-IMOVEL-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-m4.md
npm --prefix next-app start -- -p 3127
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3127 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-m4-capturas \
  --rota /blog/cidadania-portuguesa-e-aquisicao-de-imoveis-em-portugal \
  --rota /blog/beneficios-fiscais-para-novos-cidadaos-portugueses
```

O Playwright aprovou as duas rotas em computador e iPhone 13. As primeiras dobras foram inspecionadas nos dois perfis.
