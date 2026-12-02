# C03 / A1 · Reensaio da porta de qualidade

Base da main e do build: `0c7c9f6` (PR #106). Entrada concorrente: estrutura.csv real do artefato 15562910789. O ficheiro [respostas.csv](respostas.csv) regista as oito perguntas extraídas, após leitura do guia e dos destinos vinculados, com as fontes de referência. Os tipos ausente e parcial mantêm a resposta em aberto. Foram consultadas as decisões já tomadas no Registo de Validação. Esta passagem não modificou artigos, script ou decisões jurídicas.

## Comando executado

```bash
PYTHONPATH=/tmp/vl-a1-python python scripts/cotejo/lacunas.py \
  --csv /tmp/vl-lacunas-a1/estrutura.csv \
  --artigo next-app/content/blog/como-tirar-cidadania-portuguesa.mdx \
  --url https://www.cidadaniaevisto.com.br/blog/como-conseguir-cidadania-portuguesa \
  --respostas docs/planejamento/auditoria-a1/respostas.csv \
  --pagina next-app/.next/server/app/blog/como-tirar-cidadania-portuguesa.html \
  --termos 'posso fazer sozinho;qual é o caminho mais rápido;quanto custa;União Europeia;certidão de nascimento do requerente;retificação|corrigir erros em certidões;transcrição de casamento;Arquivo Distrital;Cartão de Cidadão' \
  --elementos 'checklist;calculadora;teste de elegibilidade|quiz de elegibilidade;sumário|índice do guia;data de atualização|atualizado em;Kathia Vianna;pedir uma avaliação do seu caso' \
  --gsc /tmp/vl-a1-pesquisas.csv --maximo 0 --saida /tmp/vl-a1-relatorio.md
```

**Código de saída 1.** Nove alertas contados e duas perguntas abertas. Três respostas diretas, três por link, uma ausente, uma parcial. As contagens lexicais (zero perguntas ausentes por vocabulário) não descrevem a cobertura editorial. O teste de controlo com URL ausente retornou código 2. HTML gerado no servidor com 74/74 páginas; aviso de ESLint ausente. BeautifulSoup 4.12.3 instalado temporariamente para leitura do HTML.

## Revisão de todos os alertas contados

| # | Alerta | Decisão |
|---|---|---|
| 1 | Fazer sem assessoria — pergunta ausente | **Lacuna a escrever.** Responder diretamente e distinguir via, canal e ato, com Portal da Justiça e o art. 17.º. Preservar as condições consulares já validadas. |
| 2 | Via mais rápida — pergunta parcial | **Lacuna a escrever.** Explicar como comparar a preparação e a fila das vias efetivamente aplicáveis. Usar quadros do IRN já validados e indicar o mês. |
| 3 | Página inicial de nacionalidade do IRN | **Aceite.** O guia usa a Lei da Nacionalidade e o Portal da Justiça para sustentar requisitos e canais. O índice genérico não acrescenta prova ao ponto e pode encaminhar a formulários que ficaram fora do escopo de ligação direta. |
| 4 | Comunicado histórico do IRN sobre volume de pedidos | **Aceite.** Útil se for citado o dado histórico. O guia apresenta espera por modalidade e remete ao pilar de prazos, que é o destino para volume e metodologia. |
| 5 | Expressão literal sobre fazer sozinho | **Lacuna a escrever.** Duplicação do item 1; usar uma pergunta clara na redação. |
| 6 | Expressão literal sobre a via mais rápida | **Lacuna a escrever.** Duplicação do item 2; usar linguagem de pesquisa sem prometer velocidade. |
| 7 | Expressão certidão de nascimento do requerente | **Lacuna a escrever.** O guia encaminha à lista documental, mas o quadro inicial pode nomear os documentos básicos de filhos e netos, à luz das listas oficiais por via. Preservar as distinções já validadas sobre formato. |
| 8 | Checklist | **Lacuna a escrever.** Existe PDF no Next. O HTML confirma ausência de acesso no guia; destacar junto dos documentos, após harmonização do ficheiro. |
| 9 | Calculadora | **Aceite para o guia.** Resposta de custos por link a A7. A calculadora estadual é oportunidade própria, dependente de base oficial em reais com rubricas e vigência. |

Alertas informativos de vocabulário: divergências de grafia e prevenção de problemas têm secções de preparação e correção; a chamada de próximo passo está na secção 6 e leva ao contacto. Os dois itens restantes são as perguntas 1 e 2 da tabela, que também aparecem entre as menções lexicais. Conferi no HTML o quiz, índice, data, autoria e link contextual para contacto. A marcação lexical de autoria sozinha não testa a apresentação da credencial.

## Search Console

Autenticação concluída. Exportação CSV da propriedade `https://viannalegal.com.br/`, Pesquisa Web, últimos três meses, filtro Página com URL exata `https://viannalegal.com.br/blog/como-tirar-cidadania-portuguesa`. A aba Consultas mostrou «Nenhum dado». O `Consultas.csv` exportado continha apenas o cabeçalho, com **zero linhas**. O `Filtros.csv` confirmou o tipo de pesquisa, o período e a página. O ficheiro de entrada foi normalizado por cabeçalho para consulta, impressões e posição, e `--gsc` foi executado. Não houve consultas disponíveis para comparar com os títulos nesta amostra. O código final permaneceu **1**, com os nove alertas acima.
