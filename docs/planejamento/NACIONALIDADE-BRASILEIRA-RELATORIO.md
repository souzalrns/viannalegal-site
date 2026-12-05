# M2 · Nacionalidade brasileira ao obter a portuguesa

**Meta individual** · 1.581 de 1.500 palavras.

**SIM 1.** Para a intenção «vou perder a cidadania brasileira ao obter a portuguesa?», as páginas concorrentes analisadas contextualizam a dupla nacionalidade e respondem à regra geral. M2 explica as duas hipóteses constitucionais atuais, incluindo a proteção contra apatridia, e ajuda quem tem uma portaria antiga a identificar o ato e a procurar o procedimento aplicável. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Nacionalidade Portuguesa](https://www.nacionalidadeportuguesa.com.br/vantagens-da-nacionalidade-portuguesa/).

**SIM 2.** A resposta imediata contém a regra e a condição relativa a atos anteriores. O texto cita a fonte primária junto da regra e associa a orientação administrativa ao ato de perda. As perguntas sobre passaporte, aquisição por casamento e portaria antiga têm respostas autónomas. [Emenda Constitucional 131/2023](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc131.htm) · [Ministério da Justiça — perda](https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/nacionalidade/o-que-e-perda-de-nacionalidade/perda-da-nacionalidade-brasileira).

A12, K7 e a página de dupla cidadania encaminham a pergunta brasileira para M2. A orientação do Ministério sobre reaquisição e revogação faz referência a uma portaria anterior à emenda. M2 diferencia as vias e indica quais dados apresentar para confirmar a aplicação ao caso. Nenhuma afirmação nova foi atribuída à prática do escritório. [Orientação administrativa](https://www.gov.br/mj/pt-br/assuntos/seus-direitos/migracoes/nacionalidade/reaquisicao-da-nacionalidade-brasileira/reaquisicao-revogacao/).

## Reprodução

Na raiz do repositório, após instalar as dependências do Next.js e do cotejo:

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py \
  --csv docs/planejamento/NACIONALIDADE-BRASILEIRA-ESTRUTURA.csv \
  --mapa docs/planejamento/NACIONALIDADE-BRASILEIRA-MAPA-COTEJO.csv \
  --revisao docs/planejamento/NACIONALIDADE-BRASILEIRA-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-m2-cotejo.md
npm --prefix next-app start -- -p 3123
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3123 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-m2-capturas \
  --rota /blog/perde-nacionalidade-brasileira-ao-obter-portuguesa \
  --rota /blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa \
  --rota /blog/perda-nacionalidade-portuguesa-casos-previstos \
  --rota /blog/dupla-cidadania-brasil-portugal-vantagens
```

O build gerou 160 páginas. Os 10 testes do cotejo passaram e a revisão de M2 foi finalizada com zero falhas. O Playwright aprovou as quatro rotas em computador e iPhone 13, com verificação de canónicos, sitemap, ligações e FAQ estruturada. As capturas das primeiras dobras foram inspecionadas nos dois perfis.
