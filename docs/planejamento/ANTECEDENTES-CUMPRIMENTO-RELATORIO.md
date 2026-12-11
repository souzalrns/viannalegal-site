# O4 e O6 · Antecedentes e cumprimento de pena

| Código | Página existente | Palavras / meta |
| --- | --- | ---: |
| O4 | [Condenação e naturalização](../../next-app/content/blog/condenacao-criminal-naturalizacao-portuguesa.mdx) | 2252 / 2000 |
| O6 | [Presunção e apreciação do Ministério Público](../../next-app/content/blog/presuncao-criminal-nacionalidade-ministerio-publico.mdx) | 2004 / 1200 |

**O4 · SIM 1.** A página compara o limiar e a natureza da pena, a definitividade da sentença e o tipo de crime. Explica o que verificar numa condenação estrangeira e distingue a prova por certificados dos critérios para apreciar a condenação. **SIM 2.** A resposta imediata e os exemplos indicam a condição, a disposição e a prova pertinente. [Cidadania e Visto — nacionalidade por residência](https://www.cidadaniaevisto.com.br/blog/nacionalidade-por-tempo-de-residencia) · [Cotejo anterior](NATURALIZACAO-VIAS-ESPECIAIS-RELATORIO.md).

**O6 · SIM 1.** A página distingue o estado de cumprimento da pena da suspensão da instrução do pedido de nacionalidade. Identifica que documentos esclarecer e quando o Ministério Público passa a intervir. **SIM 2.** A secção direcionada permite citar os passos pela situação do requerente, com as condições do art. 6.º junto da resposta. [Cidadania e Visto — requisitos de naturalização](https://www.cidadaniaevisto.com.br/blog/cidadania-portuguesa-por-naturalizacao-requisitos) · [Cotejo anterior](PERDA-SUSPENSAO-RELATORIO.md).

A versão consolidada citada no HTML foi alinhada com a evidência de O4. Os cotejos anteriores foram reproduzidos para as duas URLs sobre o HTML atual, com zero ocorrências. Build 162/162 e dez testes aprovados. Playwright aprovado em computador e iPhone 13 para O4, O6 e [P2](REGULAMENTO-2026-RELATORIO.md), que seguem no mesmo lote.

## Reprodução

Na raiz do repositório, após o build:

```sh
for bloco in NATURALIZACAO-VIAS-ESPECIAIS PERDA-SUSPENSAO; do
  case "$bloco" in
    NAT*) slug=condenacao-criminal-naturalizacao-portuguesa ;;
    *) slug=presuncao-criminal-nacionalidade-ministerio-publico ;;
  esac
  url=$(rg "$slug" "docs/planejamento/$bloco-MAPA-COTEJO.csv" | cut -d, -f2)
  python scripts/cotejo/lacunas.py --csv "docs/planejamento/$bloco-ESTRUTURA.csv" \
    --artigo "next-app/content/blog/$slug.mdx" --url "$url" \
    --revisao "docs/planejamento/$bloco-REVISAO.json" --html-dir next-app/.next/server/app \
    --maximo 0 --saida "/tmp/$bloco.md" || exit
done
```
