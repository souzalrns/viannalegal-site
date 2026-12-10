# M8 · Trabalho, estudo e naturalização portuguesa

Nova rota dedicada com 1501 palavras, para a meta de 1500. A página responde à contagem de períodos de estudo e trabalho. O guia principal de naturalização conserva os requisitos gerais.

**SIM 1.** A Cidadania e Visto aborda o efeito do tempo de estudo e o prazo geral. O serviço oficial descreve o visto. M8 distingue os títulos, a prova de cada período e as datas relevantes quando o estudante passa a trabalhar. [Cidadania e Visto — estudos](https://www.cidadaniaevisto.com.br/blog/as-vantagens-de-estudar-em-portugal) · [Cidadania e Visto — naturalização](https://www.cidadaniaevisto.com.br/blog/cidadania-portuguesa-por-naturalizacao-requisitos) · [Gov.pt — visto para estudo](https://www.gov.pt/servicos/pedir-um-visto-de-residencia-para-estudo-intercambio-de-estudantes-estagio-profissional-ou-voluntariado).

**SIM 2.** As respostas separam o facto de trabalhar ou estudar do estatuto de residência. A tabela e os exemplos indicam que documentos consultar, e o prazo para brasileiros e a transição têm referências próximas. A avaliação é editorial. [Lei da Nacionalidade, arts. 6.º e 15.º](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).

Build, dez testes e cotejo estrito sem ocorrências. Para reproduzir:

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/TRABALHO-ESTUDO-NACIONALIDADE-ESTRUTURA.csv \
  --mapa docs/planejamento/TRABALHO-ESTUDO-NACIONALIDADE-MAPA-COTEJO.csv \
  --revisao docs/planejamento/TRABALHO-ESTUDO-NACIONALIDADE-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-m8.md
npm --prefix next-app start -- -p 3130
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3130 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-m8-capturas \
  --rota /blog/trabalhar-ou-estudar-em-portugal-da-direito-a-nacionalidade \
  --rota /blog/naturalizacao-por-residencia-nacionalidade-portuguesa-o-que-a-lei-exige
```

O Playwright aprovou as duas rotas nos perfis computador e iPhone 13. As capturas das primeiras dobras foram inspecionadas nos dois perfis.
