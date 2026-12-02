# Cotejo editorial com a Cidadania e Visto

Entregar num único PR a leitura comparativa, a revisão das páginas, a validação do HTML e as decisões que ainda dependem de terceiros. O objetivo é cobrir as perguntas úteis da Cidadania e Visto e demonstrar pelo menos um ganho concreto por página comparada para o leitor brasileiro.

## Da pesquisa ao PR

1. **Mapear as páginas reais.** Em `mapa-artigos.csv`, ligar cada MDX à página mais relevante da Cidadania e Visto. Usar várias URLs quando cobrem intenções diferentes do mesmo artigo. Acrescentar ao registo os destinos canónicos já definidos no Projeto Executivo e no Projeto Mestre. Usar o CSV do workflow «Cotejo - extrair estrutura de artigos» (artefacto `estrutura-csv`, 14 dias). Se o conteúdo da página mudou, atualizar a extração antes do fecho.
2. **Ler o corpo do concorrente.** Percorrer a página pública e registar o que ela de facto explica, o que fica incompleto, as exceções e quais ferramentas funcionam. Registar a data e a secção do cotejo de cada ponto, com avaliação em palavras próprias. Incluir perguntas do corpo que a extração não encontrou e oportunidades concretas. Confrontar as consultas do Search Console, quando disponíveis. O concorrente serve para medir a cobertura e a utilidade. Para valores e regras jurídicas, consultar a fonte primária.
3. **Dar um destino principal a cada intenção.** Reutilizar o mesmo identificador de intenção entre as páginas do lote. Concentrar os detalhes no responsável já definido no portal e encaminhar o leitor a partir das demais. Só usar `via_link` se a ligação partir da secção pertinente e o destino renderizado responder à pergunta. Rever conflitos também com artigos fora do lote.
4. **Pesquisar, escrever e validar na mesma execução.** Para cada pergunta, conferir a fonte primária com artigo, edição ou data, o regime aplicável, e o registo de validação da Kathia em `docs/DUVIDAS.md`. Escrever a resposta logo no início, a condição que pode mudar a decisão e um próximo passo. Para ganhar utilidade, acrescentar apenas o que ajuda: exemplo brasileiro, quadro de decisões, documento que prova cada elo, recurso testado ou explicação de uma exceção. Manter a autoria e a data de revisão, o CTA de acordo com o contexto, a meta orientadora de extensão e as fontes junto às afirmações. Guardar as perguntas dependentes de fonte em `docs/DUVIDAS.md`. Manter as regras do projeto sobre formulários e pagamentos do IRN e sobre idade do RG.
5. **Validar no HTML.** Executar o build da mesma revisão. Conferir os trechos registados, a FAQ visível e no JSON-LD, os marcadores, os links e os elementos que o leitor vai usar. Testar em navegador links, ferramentas e CTAs incluídos. Rever cada comparação no relatório antes de aprovar: um trecho real ainda pode ser genérico, uma fonte oficial pode não provar a afirmação e o trecho escolhido pode omitir uma exceção. Corrigir até passar. Se uma fonte externa impedir o fecho, documentar o item e deixar a execução com código 1.
6. **Tomar a decisão final por artigo.** Pesquisar na web a pergunta que o público brasileiro faria e ler a melhor alternativa pertinente, além da Cidadania e Visto. Só fechar quando a resposta a ambas for sim: «Entre os melhores artigos encontrados na internet para esta pergunta, este é o melhor?» e «É o artigo que eu escolheria recomendar ao leitor e citar como referência?». Justificar com uma diferença verificável, olhando cobertura, fonte, clareza, próximos passos e ferramentas quando forem relevantes. Se alguma resposta for não, corrigir os pontos e repetir a avaliação na mesma revisão. Anexar o relatório, a lista de páginas e o critério usado no PR.

## Como correr

Triagem inicial ou consulta de relatórios antigos (sem decisão de aprovação):

```bash
python scripts/cotejo/lacunas.py --csv estrutura.csv --mapa scripts/cotejo/mapa-artigos.csv --saida triagem.md
```

Revisão por evidências, a partir da raiz do repositório, com BeautifulSoup instalado:

```bash
cd next-app && npm run build
cd ..
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv --mapa mapa-do-lote.csv \
  --revisao revisao-do-lote.json --html-dir next-app/.next/server/app \
  --maximo 0 --saida revisao-do-lote.md
```

Para uma página, substituir `--mapa` por `--artigo next-app/content/blog/X.mdx --url https://www.cidadaniaevisto.com.br/blog/...`. Repetir `--url` se preciso. `--html-dir` serve também para localizar os destinos internos e aceita a pasta `out/` quando o build é exportado. `--pagina` permite indicar o HTML de um único artigo explicitamente. `--gsc` recebe consultas, impressões e posição. `--termos` e `--elementos` aceitam listas separadas por `;` e alternativas separadas por `|`. Em revisão estrita, termos, títulos e links oficiais do concorrente são diagnóstico. Os elementos explicitamente pedidos são procurados no texto renderizado e devem ter o funcionamento testado em navegador se forem interativos.

## Registo JSON

Uma lista de objetos, um por par `artigo` / `url`. Cada objeto tem `leitura` com `data` (AAAA-MM-DD) e `secao` inspecionada, e uma lista `pontos`. Cada ponto tem `id` estável (slug da intenção), `pergunta`, `origem`, `secao_concorrente`, `comparacao` (resumo próprio do que a referência cobre ou deixa em aberto) e `estado`.

| Campo | Como preencher |
|---|---|
| `origem` | `csv` para cada pergunta exportada, com a pergunta exata. `corpo` para pontos encontrados na leitura. `oportunidade` para uma necessidade que a referência não cobre. Registar pelo menos um ponto além do CSV. |
| `estado` | `validado`, `pendente` ou `excluido`. Para `pendente`, indicar em `motivo` o que falta. Usar `excluido` apenas se a intenção estiver fora do escopo e justificar em `motivo`. Ausência de fonte ou de resposta fica pendente. |
| `tipo`, `destino`, `secao` | `direta` na própria página ou `via_link` no destino principal. Usar o caminho canónico no portal e o título visível da resposta. Para `via_link`, indicar também `secao_origem`; o HTML deve conter uma ligação nessa secção. |
| `resposta`, `condicao`, `passo` | Trechos literais do **nosso** HTML na secção indicada. Se não existir condição relevante, justificar em `sem_condicao`. |
| `fonte` | Objeto com `referencia` precisa e `url` institucional ou `arquivo` primário em `docs/fontes/`. A secção tem de mostrar a referência ou conter o link. Confirmar manualmente que a fonte sustenta a afirmação. |
| `resultado` | `equivale` ou `supera`. Para `supera`, explicar em `ganho` como o leitor toma uma decisão melhor e indicar em `diferencial` o trecho do nosso HTML que o demonstra. Pelo menos um ponto deve comprovar ganho em cada comparação. |

Modelo de ponto em aberto, sem publicar nem dar crédito a uma resposta ainda ausente:

```json
{
  "id": "apresentar-pedido-por-conta-propria",
  "pergunta": "Preciso de assessoria ou posso conseguir a cidadania portuguesa sozinho?",
  "origem": "csv",
  "secao_concorrente": "Perguntas Frequentes sobre Cidadania Portuguesa",
  "comparacao": "A referência responde em termos de canais. O leitor também precisa distinguir a apresentação por correio da presença pessoal no consulado.",
  "estado": "pendente",
  "motivo": "Falta a resposta direta e verificável no HTML."
}
```

### Decisão final por artigo

Incluir `decisao_final` em apenas um dos pares de cada artigo. O fecho usa todos os pares desse artigo na execução. Registar `consulta` (pesquisa real), `url_alternativa` (uma página pertinente de outro site), `comparacao_final` (diferença que decide a escolha), e os booleanos `melhor_entre_consultados` e `recomendaria`. Com dois `true`, indicar em `ganhos` os IDs que provam a escolha no HTML. Com qualquer `false`, listar as correções em `melhorias`. A escolha vale para as páginas consultadas e para a pergunta pesquisada.

### Critério de aprovação

- **Código 0**, em revisão com `--maximo 0`, significa que os registos, os trechos do HTML, a higiene, os ganhos e a decisão final passaram nos testes automáticos. A validade jurídica e o mérito de cada comparação continuam a exigir a revisão do PR.
- **Código 1** indica evidência ou cobertura em falta. `--respostas` continua legível em triagem para consulta histórica, sem servir como prova.
- **Código 2** indica entrada inválida, HTML da página auditada ausente ou sem correspondência canónica, URL sem extração ou nenhuma página comparada. Uma triagem concluída não é uma aprovação editorial.
- O script não copia nem armazena o corpo do concorrente. A leitura comparativa e a conferência das fontes são feitas na própria revisão. Confirme afirmações de revisores automáticos com `rg` no texto ou verificação no HTML. Use `resumo-guia.py` para limitar leituras repetidas, e reabra o trecho original quando precisar confirmar algo.
