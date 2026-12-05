# L11–L12 · Renovação documental e instalação em Portugal

| Intenção | Palavras / meta | SIM 1 · vantagem editorial nas comparações | SIM 2 · condições para citação |
| --- | ---: | --- | --- |
| [L11 · Renovar documentos portugueses no Brasil](/blog/renovar-documentos-portugueses-no-brasil) | 1406 / 1400 | A Cidadania e Visto explica a primeira emissão. A DNA Cidadania apresenta a sequência, mas agrega situações com procedimentos distintos e atribui dez anos ao passaporte de adultos. O guia distingue o calendário, a validade de cinco anos do passaporte comum, a morada, a segunda via e a elegibilidade por canal. | A janela de seis meses e as condições de renovação estão junto da orientação oficial. A validade do passaporte remete para a norma consolidada e os exemplos indicam os passos por situação. |
| [L12 · Mudar do Brasil para Portugal](/blog/mudar-para-portugal-depois-da-cidadania) | 2204 / 2200 | A Cidadania e Visto apresenta a mudança como direito. Viva em Portugal cobre documentos de vários perfis brasileiros. O guia organiza as dependências para a família do novo cidadão e diferencia viagem, instalação, morada fiscal, centro de saúde e escola. | O prazo do procedimento familiar vem acompanhado da condição de aplicação e da orientação da AIMA. A tabela aponta o serviço competente para cada passo. |

O cotejo registra as intenções e as decisões editoriais. Os dois SIM em cada linha referem-se às páginas consultadas e à qualidade das respostas, sem previsão de posicionamento ou citações. A12 encaminha para L11 e L12. L10 continua a tratar a conservação da nacionalidade. Não se introduziu prática de escritório que dependa de confirmação jurídica adicional.

- [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada), [DNA Cidadania](https://dnacidadania.com.br/servicos-consulares/) e [Viva em Portugal](https://www.vivaemportugal.com.br/documentos/).
- [Gov.pt — renovação do Cartão de Cidadão](https://www.gov.pt/servicos/renovar-o-cartao-de-cidadao), [Diário da República — passaporte comum](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2000-34461675) e [AIMA — familiares de cidadãos portugueses](https://aima.gov.pt/pt/noticias/foioip).

## Reprodução

Na raiz do repositório, com as dependências do Next.js e do cotejo instaladas:

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py \
  --csv docs/planejamento/MUDANCA-RENOVACAO-ESTRUTURA.csv \
  --mapa docs/planejamento/MUDANCA-RENOVACAO-MAPA-COTEJO.csv \
  --revisao docs/planejamento/MUDANCA-RENOVACAO-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-mudanca-cotejo.md
npm --prefix next-app start -- -p 3120
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3120 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-mudanca-capturas \
  --rota /blog/renovar-documentos-portugueses-no-brasil \
  --rota /blog/mudar-para-portugal-depois-da-cidadania \
  --rota /blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa
```

O build gerou 159 páginas. Os 10 testes do cotejo passaram e as duas revisões foram finalizadas com `--maximo 0`. O Playwright aprovou as três páginas em computador e iPhone 13, incluindo as URLs canónicas, entradas no sitemap, perguntas visíveis e dados estruturados. As primeiras dobras foram inspecionadas nos dois formatos.
