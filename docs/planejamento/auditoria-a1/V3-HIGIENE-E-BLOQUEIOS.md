# C03 / A1 · Higiene do guia e revisão das propostas

02/12/2026 · Base `ea9ee0b` da `main`. Guia auditado sem alterações. CSV real do workflow de cotejo, artefacto `15562910789`.

## Execução

```bash
python scripts/cotejo/resumo-guia.py next-app/content/blog/como-tirar-cidadania-portuguesa.mdx
cd next-app && npm run build
cd ..
python scripts/cotejo/lacunas.py \
  --csv /tmp/vl-v3/estrutura.csv \
  --artigo next-app/content/blog/como-tirar-cidadania-portuguesa.mdx \
  --url https://www.cidadaniaevisto.com.br/blog/como-conseguir-cidadania-portuguesa \
  --respostas docs/planejamento/auditoria-a1/respostas.csv \
  --pagina next-app/.next/server/app/blog/como-tirar-cidadania-portuguesa.html \
  --termos 'posso fazer sozinho;qual é o caminho mais rápido;quanto custa;União Europeia;certidão de nascimento do requerente;retificação|corrigir erros em certidões;transcrição de casamento;Arquivo Distrital;Cartão de Cidadão' \
  --elementos 'checklist;calculadora;teste de elegibilidade|quiz de elegibilidade;sumário|índice do guia;data de atualização|atualizado em;Kathia Vianna;pedir uma avaliação do seu caso' \
  --maximo 0 --saida /tmp/vl-v3/lacunas.md
```

`resumo-guia.py` saiu com **0**. O build produziu **74/74** páginas com o aviso de ESLint ausente. `lacunas.py` saiu com **1** (10 ocorrências acima do máximo 0). As duas perguntas abertas permanecem assim no CSV, porque este PR não aplica as propostas ao artigo.

| Higiene | Resultado e decisão |
|---|---|
| Marcadores | **Aceitar.** O `rg` no MDX localizou cinco usos de `{{prazo:…}}`, quatro chaves distintas. Nenhum ficou no HTML bruto. O texto renderizado mostra os quatro valores produzidos pela tabela para netos, filhos maiores por inscrição, casamento e naturalização. |
| FAQ e FAQPage | **Aceitar.** O `rg` confirmou `faq: []` e a secção do corpo. Uma leitura independente do HTML encontrou um FAQPage com as mesmas 10 perguntas visíveis, na mesma ordem. |
| Links internos | **Aceitar.** O script encontrou zero rotas internas sem destino no guia atual. Conferi no repositório as rotas que o revisor recomendou usar no rascunho. A descarga proposta é um caso separado: o `rg` em `next.config.js` confirmou a regra que envia o PDF para `/documentos`. |
| Promessas e claims | **Aceitar.** O único alerta é «fonte única» na linha 7. O `rg` localizou o termo em `unique_promise` e confirmou que `lib/content.ts` usa `resolverPrazos` de `prazos-data.ts`. A frase descreve a centralização interna e não aparece no texto visível do guia. Não é promessa de prazo ou de resultado. |

## Ocorrências restantes

| Alerta | Decisão |
|---|---|
| Pergunta sobre pedir por conta própria | **Corrigir no artigo em etapa posterior.** Pergunta ausente, com resposta preparada e fontes no rascunho. |
| Pergunta sobre a via com menor espera | **Corrigir em etapa posterior.** Resposta parcial na FAQ sobre comparar vias. Aplicar ali o texto revisto. |
| Termo «posso fazer sozinho» | **Corrigir com a FAQ.** O teste lexical e a pergunta aberta correspondem à mesma necessidade. |
| Termo «qual é o caminho mais rápido» | **Corrigir com a FAQ existente.** A pergunta deve orientar a escolha entre vias aplicáveis, sem promessa de rapidez. |
| Termo «certidão de nascimento do requerente» | **Corrigir ao acrescentar o quadro.** O `rg` confirmou que o guia remete à lista especializada e não contém a formulação específica procurada. |
| Índice geral de nacionalidade do IRN | **Aceitar a ausência.** O guia usa o enquadramento legal e preserva a decisão de não encaminhar o leitor para formulários ou pagamento. |
| Notícia do IRN sobre o volume de pedidos recebidos | **Aceitar a ausência.** Um volume acumulado não demonstra a espera individual e não é necessário para responder às perguntas do guia. |
| Checklist | **Corrigir ao integrar as propostas.** A redação do ficheiro já foi harmonizada. Usar a lista web até validar a disponibilização do PDF. |
| Calculadora | **Aceitar a ausência no guia.** Remeter custos ao pilar próprio para concentrar tarifas e respetivas fontes. O quiz tem a função distinta de orientar a leitura sobre elegibilidade. |

## Decisões sobre o 04-critic.json

1. **Art. 31.º — confirmado.** A consolidação do Diário da República mantém a redação dada pelo DL n.º 26/2022. A Lei Orgânica n.º 1/2026 mandou adaptar o Regulamento no art. 4.º e alterou a regra consular no art. 17.º da Lei da Nacionalidade. A busca no DR não localizou alteração posterior do art. 31.º até esta conferência. O DL n.º 218/2026 versa sobre estatísticas oficiais. O `rg` localizou no rascunho as frases sobre impresso, reconhecimento generalizado e cédula. Foram substituídas pela distinção entre via, canal e forma da procuração. Fontes: [art. 31.º consolidado](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175-180718715), [Lei Orgânica n.º 1/2026](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975), [DR de 26/11/2026](https://diariodarepublica.pt/dr/detalhe/diario-republica/230-2026-1200665671).
2. **Netos — lista de partida completada.** O `rg` confirmou que a linha anterior deixava a lista em aberto. Confrontei o Modelo 1D do IRN para maiores (edição 05/2026, p. 3, Quadros 2 e 3) com o art. 10.º-A, n.º 3, e a redação de 2026 da Lei da Nacionalidade. A lista distingue as certidões da linha familiar, a possível obtenção de registos pelos serviços e os documentos adicionais conforme o caso. O Portal da Justiça foi usado para cotejar as certidões, não para substituir a lei na descrição dos requisitos de ligação efetiva. Fontes: [Regulamento, art. 10.º-A](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175-180718696), [Lei da Nacionalidade republicada](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975), Modelo 1D do IRN (referência primária interna).
3. **Prazos — afirmações numéricas excluídas do rascunho.** O `rg` confirmou no registo de validação da Kathia que o IRN envia os quadros aos advogados e em `prazos-data.ts` que os valores atuais referem uma compilação externa. A busca pública e o inventário de fontes no repositório não localizaram o quadro original de outubro de 2026. A resposta ensina a comparação e remete ao pilar existente. A verificação direta dos números continua dependente da obtenção do original e da legenda. A decisão anterior da Kathia e a tabela validada foram preservadas.
4. **Checklist — texto harmonizado no PDF do Next.** `pdftotext -layout` e `rg` confirmaram «consulte sempre um advogado». A recomendação passou a ser condicional e facultativa. A comparação do texto extraído mostrou apenas duas linhas alteradas e a página foi revista renderizada. A chamada passou a remeter para a lista web enquanto existir o redirecionamento do PDF.

A afirmação do revisor de que cada afirmação do rascunho já tinha fonte foi rejeitada: a frase antiga sobre o início do prazo com o pedido completo não tinha suporte identificado. Foi removida. As propostas aplicadas ao rascunho seguem as fontes primárias acima e o [registo de validação](../../DUVIDAS.md). A nova pendência documental foi registada sem reabrir a resposta já validada pela Kathia.
