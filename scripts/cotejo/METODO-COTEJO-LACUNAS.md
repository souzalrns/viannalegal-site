# Método de lacunas: cada artigo contra a concorrência

Objetivo: que nenhum artigo nosso fique atrás da concorrência em perguntas e informação. A revisão deixa de ser pontual e passa a ter o mesmo passo-a-passo em todos os artigos.

## Passos (por artigo)
1. **Triagem automática** (`lacunas.py`). Compara com o nosso MDX: cabeçalhos e perguntas do concorrente (já extraídos por `extrair_estrutura.py`), fontes oficiais que ele cita e nós não, extensão e data de atualização, e pesquisas reais do Search Console sem título nosso que as trate (`--gsc`). Mapa dos artigos em `mapa-artigos.csv`.
2. **Leitura humana ou de agente** das páginas do concorrente. A triagem só vê cabeçalhos; profundidade como «justificação judicial» ou «Torre do Tombo» só se vê lendo o corpo. Cada ponto lido entra em `--termos`, e os elementos (checklist, calculadora, teste, sumário) em `--elementos`; o relatório diz OK ou FALTA.
3. **Pesquisas reais** (Search Console, ver `docs/planejamento/SEARCH-CONSOLE-2026-11-30.md`): o artigo responde às pesquisas em que já aparecemos?
4. **Fonte primária** para cada lacuna aceite (lei, RERN, portal oficial). Sem fonte, a lacuna fica registada e não entra no artigo.
5. **Oportunidade**: perguntas que a concorrência também não responde, só com fonte oficial.
6. **Redação nas nossas palavras**; nada copiado do concorrente.
7. **Porta de qualidade**: repetir `lacunas.py ... --maximo 0` e anexar o resultado no PR. Falhas abertas devem ser zero ou justificadas uma a uma.

## Como correr
```
python scripts/cotejo/lacunas.py --csv estrutura.csv --mapa scripts/cotejo/mapa-artigos.csv --saida relatorio.md
python scripts/cotejo/lacunas.py --csv estrutura.csv --artigo next-app/content/blog/X.mdx --url https://... --termos "termo a;termo b" --elementos "checklist;calculadora" --gsc pesquisas.csv --maximo 0
```
`estrutura.csv` sai do workflow «Cotejo - extrair estrutura de artigos» (artefacto `estrutura-csv`, 14 dias).

## Limites
- Compara vocabulário, não o sentido. «Tratado» só diz que o tema está num título nosso, não que a resposta é boa.
- Não substitui a validação jurídica.
- O teste de fontes compara domínio e caminho; um link equivalente noutro domínio (ex.: página em vez de PDF) conta como em falta. Rever à mão.
