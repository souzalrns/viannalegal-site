# Cotejo editorial A6–A8 · 03/12/2026

**Veredito. Sim, recomendaria os três artigos revistos como referência para o leitor que prepara o pedido a partir do Brasil.** Os critérios de mérito face às páginas consultadas e de recomendação foram avaliados por artigo e estão no [registo completo](A6-A8-REVISAO.json). Em cada caso, a comparação começou pela Cidadania e Visto e foi cruzada com referências institucionais.

| Pilar | Vantagem da versão revista | Limite registado |
|---|---|---|
| A6 · Documentos | Checklist de compra e apostila, prioridades por via, dispensa de certidão e distinção entre validade do código, prazo do certificado criminal e instruções para a certidão de nascimento. | O checklist publicado no corpo está atualizado. A revisão integral do PDF continua em C04.A6. |
| A7 · Custos | Rubrica verificável por ato, pagamentos em euros separados dos custos em reais e distinção entre eventual cobrança indevida e indeferimento. | A calculadora por estado da Cidadania e Visto continua mais completa nessa função. A base estadual com vigência e a calculadora própria permanecem no plano. |
| A8 · Prazos | Diferencia modalidade, serviço, mês do quadro e fase individual. A transcrição de casamento passou a ficar fora das colunas de conservatórias. O artigo indica o próximo passo em caso de notificação. | Os números validados e a fonte única foram preservados. Sem o original, não se atribui uma nova data em análise a novembro nem se calcula evolução mensal. A publicação do concorrente usa quadros de meses distintos para Porto e Lisboa. |

O comparativo documental aponta para o guia principal e para os artigos de cada via. Os detalhes de acompanhamento passo a passo continuam no artigo operacional. A competitividade editorial não mede a escolha de uma IA em pesquisas públicas.

## Validação

Base `585099e` da `main` e CSV do artefacto `15562910789`. **Código 0** no lote, após conferir 22 perguntas da Cidadania e Visto e três pontos adicionais. O build gerou 74/74 páginas, com aviso de ESLint ausente. Dez testes do verificador passaram, incluindo a resolução de ligações para pilares no nível de `content/` e para artigos em `content/blog/`.

```bash
cd next-app && npm run build
cd ..
TZ=Europe/Lisbon python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/A6-A8-MAPA-COTEJO.csv \
  --revisao docs/planejamento/A6-A8-REVISAO.json \
  --html-dir next-app/.next/server/app \
  --maximo 0 --saida relatorio.md
```

Em Playwright, as três páginas devolveram HTTP 200 no computador e no telemóvel. Foram comparadas as 20 perguntas visíveis com o FAQPage, confirmada a resolução dos marcadores e verificados três destinos internos. Os quadros foram inspecionados depois de reduzir o número de colunas nas listas de documentos e despesas. A tabela de nacionalidade mantém as referências aprovadas e o texto apresenta separadamente o prazo de transcrição de casamento.

## Expansão A7 · 03/12/2026

Base `512b5a6` da `main`, com #125 integrado. A página de custos chegou a **3.629 palavras**, perante a meta de 3.500. A expansão mostra como orçar certidões de valores diferentes, separar emissões e apostilamentos por cartório e comparar pagamentos em euros pelo custo efetivo do câmbio.

A calculadora de documentos está em `/quanto-custa`. Multiplica a quantidade de apostilas pelo preço unitário e soma o total das certidões informado pelo leitor. Para qualquer estado, aceita o valor confirmado pela serventia. Em 2026 também oferece referências de Minas Gerais e Rio de Janeiro. Se o leitor dispõe de preço final com encargos, pode usá-lo em vez da referência. O cálculo corre no browser e distingue o subtotal em reais da taxa portuguesa.

| Predefinição | Valor de referência | Vigência e abrangência |
|---|---:|---|
| Minas Gerais | R$ 182,91 | Tabela 8, item 13, com vigência desde 01/01/2026. Emolumentos e taxa de fiscalização. Consultar ISS municipal. [TJMG](https://www8.tjmg.jus.br/institucional/at/pdf/cpo86642025.pdf) |
| Rio de Janeiro | R$ 156,92 | Desde 09/03/2026. Estimativa com o emolumento de R$ 105,24, os acréscimos do art. 5.º e o selo. Confirmar o total no cartório e o ISS aplicável. [TJRJ](https://www.tjrj.jus.br/documents/d/cgj/portaria_n_516-26_cgj) |

A ampliação automática a outras UFs depende de extrair as rubricas e vigências nas fontes primárias. O exemplo do Amazonas mantém o valor editorial anterior, sem o usar como predefinição. As duas predefinições de 2026 deixam de alimentar o cálculo na mudança de ano. O concorrente tem uma base automática mais ampla. A nova versão foi cotejada também com o [Teste Nacionalidade](https://testenacionalidade.com/guia/custo-total-da-cidadania-portuguesa-a-partir-do-brasil) e recebeu duas respostas adicionais com evidências no HTML.

A dúvida 95 foi verificada no ato normativo e no FAQ do CNJ. A atualização sobre indeferimento liminar cita a regra específica do art. 18.º, item 2.4, do RERN. O texto preserva a distinção para pagamentos em duplicado ou alegadamente indevidos.

O mesmo comando retornou **código 0**, agora com **27 pontos** no conjunto A6–A8. O build gerou **74/74 páginas**, com o aviso existente de ESLint ausente. Playwright conferiu em computador e telemóvel os cálculos de MG e RJ, substituição de preço estadual por orçamento, cálculo manual, validação decimal, quantidade zero, fontes, sete FAQs e ligação ao pilar de prazos. As capturas da calculadora foram revistas nos dois tamanhos.
