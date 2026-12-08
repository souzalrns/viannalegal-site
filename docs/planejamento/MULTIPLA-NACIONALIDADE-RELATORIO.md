# M12 · Cidadania portuguesa para quem já tem outra nacionalidade

A rota existente foi ampliada para 1501 palavras, com meta de 1500. A página orienta o brasileiro que já tem uma terceira nacionalidade a confirmar o efeito da atribuição ou aquisição portuguesa perante cada autoridade, preparar a prova de residência e resolver diferenças nos documentos.

**SIM 1.** As páginas comparadas respondem principalmente sobre a conservação dos vínculos português e brasileiro. O guia acrescenta a sequência para consultar a autoridade estrangeira antes de avançar, identificar a data relevante e distinguir certidões de nacionalidade, identificação e documentos de residência. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Nacionalidade Portuguesa](https://www.nacionalidadeportuguesa.com.br/vantagens-da-nacionalidade-portuguesa/).

**SIM 2.** A resposta imediata indica o limite territorial da regra portuguesa. A tabela associa cada pergunta ao órgão competente. Os exemplos identificam a via portuguesa e as provas necessárias, sem pressupor uma regra uniforme para terceiros países. [Lei da Nacionalidade, arts. 1.º, 6.º, 27.º e 28.º](https://diariodarepublica.pt/dr/detalhe/lei-organica/1-2026-1123539996) · [Emenda Constitucional 131/2023](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc131.htm).

A avaliação refere-se ao conteúdo editorial. Nenhuma afirmação nova foi atribuída à prática da advogada.

## Reprodução

Na raiz do repositório, após instalar as dependências do Next.js e do cotejo:

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py \
  --csv docs/planejamento/MULTIPLA-NACIONALIDADE-ESTRUTURA.csv \
  --mapa docs/planejamento/MULTIPLA-NACIONALIDADE-MAPA-COTEJO.csv \
  --revisao docs/planejamento/MULTIPLA-NACIONALIDADE-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-m12.md
npm --prefix next-app start -- -p 3125
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3125 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-m12-capturas \
  --rota /blog/cidadania-portuguesa-para-brasileiros-com-dupla-nacionalidade-nao-portuguesa \
  --rota /blog/dupla-cidadania-brasil-portugal-vantagens \
  --rota /blog/perde-nacionalidade-brasileira-ao-obter-portuguesa
```

Build 161/161, dez testes do cotejo aprovados e cotejo estrito sem ocorrências. Playwright aprovado em três rotas, em computador e iPhone 13. Primeiras dobras inspecionadas nos dois perfis.
