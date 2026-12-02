# Método de lacunas: cada artigo contra a concorrência

Objetivo: que nenhum artigo nosso fique atrás da concorrência em perguntas e informação. A revisão deixa de ser pontual e passa a ter o mesmo passo-a-passo em todos os artigos.

## Passos (por artigo)
1. **Triagem automática** (`lacunas.py`). Compara os cabeçalhos e perguntas do concorrente, já extraídos por `extrair_estrutura.py`, com o nosso MDX e lista o que ele trata e nós não. Mapa dos artigos em `mapa-artigos.csv`.
2. **Leitura humana ou de agente** das páginas do concorrente. A triagem só vê cabeçalhos; profundidade como «justificação judicial» ou «Torre do Tombo» só se vê lendo o corpo. Cada ponto lido entra em `--termos`, e o relatório diz OK ou FALTA.
3. **Pesquisas reais** (Search Console, ver `docs/planejamento/SEARCH-CONSOLE-2026-11-30.md`): o artigo responde às pesquisas em que já aparecemos?
4. **Fonte primária** para cada lacuna aceite (lei, RERN, portal oficial). Sem fonte, a lacuna fica registada e não entra no artigo.
5. **Oportunidade**: perguntas que a concorrência também não responde, só com fonte oficial.
6. **Redação nas nossas palavras**; nada copiado do concorrente.
7. **Repetir** `lacunas.py` e anexar o resultado no PR: lacunas abertas devem ser zero ou justificadas.

## Como correr
```
python scripts/cotejo/lacunas.py --csv estrutura.csv --mapa scripts/cotejo/mapa-artigos.csv --saida relatorio.md
python scripts/cotejo/lacunas.py --csv estrutura.csv --artigo next-app/content/blog/X.mdx --url https://... --termos "termo a;termo b"
```
`estrutura.csv` sai do workflow «Cotejo - extrair estrutura de artigos» (artefacto `estrutura-csv`, 14 dias).

## Limites
- Compara vocabulário, não o sentido. «Tratado» só diz que o tema está num título nosso, não que a resposta é boa.
- Não substitui a validação jurídica.
