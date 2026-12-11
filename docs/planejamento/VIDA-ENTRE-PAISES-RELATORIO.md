# M9 · Viver entre o Brasil e Portugal depois da cidadania

Rota reaproveitada com 1600 de 1600 palavras.

**SIM 1.** A Cidadania e Visto orienta a mudança e o guia da PwC explica o enquadramento fiscal português. M9 trata a rotina de quem mantém vínculos nos dois países, incluindo a diferença entre morada, registo eleitoral, residência fiscal e cobertura de saúde. Traz cenários de temporadas e de mudança efetiva. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [PwC — IRS](https://www.pwc.pt/pt/pwcinforfisco/guia-fiscal/2026/irs.html).

**SIM 2.** O texto oferece respostas por situação e liga o critério de residência e a alteração de morada a fontes oficiais. A tabela associa cada decisão ao organismo competente. A avaliação é editorial. [Código do IRS, art. 16.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs16.aspx) · [Gov.pt — alteração de morada](https://www.gov.pt/servicos/alterar-a-morada-do-cartao-de-cidadao).

Build e dez testes aprovados. Cotejo sem ocorrências. Playwright aprovado em M9 e M1, em computador e iPhone 13. Primeiras dobras inspecionadas nos dois perfis.

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/VIDA-ENTRE-PAISES-ESTRUTURA.csv \
  --mapa docs/planejamento/VIDA-ENTRE-PAISES-MAPA-COTEJO.csv \
  --revisao docs/planejamento/VIDA-ENTRE-PAISES-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-m9.md
npm --prefix next-app start -- -p 3129
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3129 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-m9-capturas \
  --rota /blog/cidadania-portuguesa-o-que-acontece-se-eu-viver-entre-brasil-e-portugal \
  --rota /blog/dupla-cidadania-brasil-portugal-vantagens
```
