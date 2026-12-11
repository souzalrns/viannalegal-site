# C10, C11 e O9 · Registos e nomes dos ascendentes

| Intenção | Palavras / meta | Parecer |
| --- | ---: | --- |
| C10 | 3088 / 1800 | Cobertura confirmada na rota de H8, com sequência para procurar freguesia, distinguir homónimos e apresentar ficha ao arquivo. |
| C11 | 1883 / 1800 | Cobertura confirmada na rota de H12, que distingue erro no registo, divergência explicável e retificação. |
| O9 | 1883 / 1400 | Secção acrescentada na rota de H12 para António e Antônio, incluindo comparação de filiação e pesquisa em índices. |

**C10 · SIM 1.** A página documenta a passagem de pistas brasileiras à identificação da freguesia e ao pedido ao detentor do livro. **SIM 2.** A ficha de pesquisa, a distinção entre arquivo e conservatória e os exemplos dão contexto que permite citar uma resposta por situação. [Cotejo H8](PROVA-DOCUMENTAL-RELATORIO.md).

**C11 · SIM 1.** A página liga o tipo de divergência ao registo onde nasceu e ao procedimento adequado. **SIM 2.** Cada solução indica prova, entidade e regra aplicável. [Cotejo H12](REGISTOS-IDENTIDADE-RELATORIO.md).

**O9 · SIM 1.** O exemplo com as duas grafias acrescenta a comparação da pessoa, dos pais e da naturalidade antes de decidir se deve corrigir algum registo. **SIM 2.** A secção oferece um próximo passo verificável e encaminha para a busca de certidões e para o código aplicável. [Guia H12](../../next-app/content/blog/divergencias-de-nome-na-cidadania-portuguesa.mdx).

O build passou. Duas revisões direcionadas obtiveram zero ocorrências no HTML atual. O Playwright aprovou H8, H12 e a página de retificação em computador e iPhone 13. A avaliação aproveita as fontes e comparações dos relatórios de H8 e H12. O CSV reconstitui os cabeçalhos da Cidadania e Visto. Os relatórios de execução estão em `/tmp/vianna-asc` e as capturas em `/workspace/shared/downloads/viannalegal-registos-ascendentes`.

```sh
npm --prefix next-app run build
python scripts/cotejo/lacunas.py --csv docs/planejamento/REGISTOS-ASCENDENTES-ESTRUTURA.csv \
  --artigo next-app/content/blog/como-buscar-certidoes-portuguesas-portugal.mdx \
  --url https://www.cidadaniaevisto.com.br/blog/assento-de-bastimo-do-portugues-em-portugal-como-fazer \
  --html-dir next-app/.next/server/app --revisao docs/planejamento/REGISTOS-ASCENDENTES-REVISAO.json \
  --maximo 0 --saida /tmp/vianna-c10.md
python scripts/cotejo/lacunas.py --csv docs/planejamento/REGISTOS-ASCENDENTES-ESTRUTURA.csv \
  --artigo next-app/content/blog/divergencias-de-nome-na-cidadania-portuguesa.mdx \
  --url https://www.cidadaniaevisto.com.br/blog/erro-nome-certidao-portuguesa-retificacao-brasil \
  --html-dir next-app/.next/server/app --revisao docs/planejamento/REGISTOS-ASCENDENTES-REVISAO.json \
  --maximo 0 --saida /tmp/vianna-c11-o9.md
```
