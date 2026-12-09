# M3–M6 e M12 · Lote editorial

| Código | Palavras / meta | Relatório ou ganho verificado |
| --- | ---: | --- |
| M3 | 2204 / 2200 | [IRS e IFICI](IRS-IFICI-RELATORIO.md) |
| M4 | 2007 / 2000 | [Compra de imóvel](COMPRA-IMOVEL-RELATORIO.md) |
| M5 | 1800 / 1800 | Herança entre Brasil e Portugal |
| M6 | 1500 / 1500 | Dia da Defesa Nacional e alistamento brasileiro |
| M12 | 1501 / 1500 | [Múltipla nacionalidade](MULTIPLA-NACIONALIDADE-RELATORIO.md) |

**M5 · SIM 1.** A Cidadania e Visto aborda transmissão da nacionalidade aos descendentes. O Portal Europeu da Justiça explica a sucessão em Portugal. A página da ViannaLegal une a preparação para atos em dois países sem misturar a via da nacionalidade, a lei da sucessão e os efeitos fiscais. **SIM 2.** As respostas identificam o papel da última residência habitual, da escolha de lei, da localização dos bens e do parentesco. A fonte portuguesa sobre isenção está junto da condição e o texto indica as provas que podem ser necessárias. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Portal Europeu da Justiça](https://e-justice.europa.eu/topics/family-matters-inheritance/inheritance/succession/pt_pt) · [Código do Imposto do Selo](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/selo/Pages/selo6.aspx).

**M6 · SIM 1.** O artigo concorrente trata de direitos pós-aprovação. O Balcão Único detalha o procedimento português. O guia acrescenta a comparação com o alistamento brasileiro e exemplos para quem recebe uma convocatória ou reside no estrangeiro. **SIM 2.** A resposta imediata distingue os sistemas e as fontes aparecem junto de cada condição, incluindo a prova de residência para a dispensa portuguesa e o ano de alistamento brasileiro. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Balcão Único da Defesa](https://bud.gov.pt/ddn.html) · [Gov.br — alistamento](https://www.gov.br/pt-br/servicos/alistar-se-no-servico-militar-obrigatorio).

A avaliação de superioridade e adequação para citação é editorial e circunscrita às questões cotejadas. Foram reaproveitadas as cinco URLs existentes. Nenhuma afirmação nova foi atribuída à prática da advogada.

## Reprodução

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
for bloco in IRS-IFICI COMPRA-IMOVEL HERANCA-DEVERES MULTIPLA-NACIONALIDADE; do
  python scripts/cotejo/lacunas.py --csv "docs/planejamento/${bloco}-ESTRUTURA.csv" \
    --mapa "docs/planejamento/${bloco}-MAPA-COTEJO.csv" \
    --revisao "docs/planejamento/${bloco}-REVISAO.json" \
    --html-dir next-app/.next/server/app --maximo 0 --saida "/tmp/${bloco}.md" || exit
done
npm --prefix next-app start -- -p 3128
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3128 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-familia-capturas \
  --rota /blog/beneficios-fiscais-para-novos-cidadaos-portugueses \
  --rota /blog/cidadania-portuguesa-e-aquisicao-de-imoveis-em-portugal \
  --rota /blog/cidadania-portuguesa-e-heranca-o-que-os-descendentes-precisam-saber \
  --rota /blog/cidadania-portuguesa-e-servico-militar-obrigatorio \
  --rota /blog/cidadania-portuguesa-para-brasileiros-com-dupla-nacionalidade-nao-portuguesa
```

O build, os dez testes e o cotejo estrito dos cinco guias passaram. O Playwright aprovou as cinco rotas em computador e iPhone 13. As primeiras dobras foram inspecionadas em ambos os formatos.
