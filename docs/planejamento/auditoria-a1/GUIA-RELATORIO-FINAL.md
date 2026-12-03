# C03 / A1 · Fecho editorial do guia principal

**Decisão de 02/12/2026.** Sim às duas perguntas do método. Entre as referências consultadas para orientar um brasileiro na escolha da via e no primeiro passo do pedido, este é o guia que recomendamos e citaríamos. O critério tem esse recorte editorial. A decisão está no [registo completo de evidências](GUIA-REVISAO-FINAL.json), com os trechos correspondentes à versão renderizada.

## Comparação e decisões

- [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/como-conseguir-cidadania-portuguesa). Cobriu oito perguntas expressas, documentos por via, caminhos de apresentação, etapas após a aprovação e instrumentos úteis. A calculadora de certidões por estado é uma vantagem específica. O guia ViannaLegal preserva a ligação ao pilar de custos e orienta a recolha de preços oficiais, sem replicar uma base estadual fragmentária. A calculadora continua no Projeto-Mestre como ferramenta própria.
- [Exame Nacionalidade](https://examenacionalidade.pt/br/guia/nacionalidade-portuguesa-para-brasileiros). Referência editorial adicional para as vias do Brasil, a explicação da dupla nacionalidade e a parte da residência. A versão ViannaLegal foi escolhida para a intenção do guia por combinar os regimes de 2026, a prova de cada elo familiar, o exemplo de escolha entre duas vias e as condições da apresentação consular. Também cobre a conservação da nacionalidade brasileira com a EC n.º 131/2023.
- [Portal da Justiça — netos](https://justica.gov.pt/Como-obter-a-nacionalidade-portuguesa/E-neto-de-um-portugues). Fonte institucional para conferir os registos, cruzada com o art. 10.º-A e o Modelo 1D (maiores, 05/2026). Mantém-se como fonte de instrução, sem ligar a minuta ou pagamentos no guia.
- **Prazos.** Números já validados e parâmetros em `prazos-data.ts` preservados, sem estimativa nova. O guia identifica os números como uma compilação indicativa de outubro e separa o estado individual, verificável no Portal da Justiça. A ausência do original para conferência direta continua em `A1-IRN-01`.
- **Checklist.** Sequência dentro do guia, aberta e diretamente acessível. A rota antiga do PDF redireciona para `/documentos`; o guia não promete download.
- **Canibalização.** Este é o guia geral. Mantém o mesmo URL e o índice histórico. As instruções detalhadas de certidões, requisitos de netos, taxas, filas e direitos da dupla nacionalidade continuam nas páginas responsáveis pelas respetivas intenções.
- **Metas e pesquisa.** 6.403 palavras de corpo segundo o cotejo, acima da meta orientadora de 5.000 do A1. O último registo de Search Console da rota exata, últimos três meses, trouxe zero linhas de Consultas ([auditoria anterior](RELATORIO.md)). A escolha das perguntas combina as páginas efetivamente lidas e o inventário editorial do Projeto Executivo.

## Execução

Base `ea9ee0b` da `main`, com as alterações de higiene e do método dos PRs #111 e #112 integradas na validação. CSV real do artefacto `15562910789` e leitura pública em 02/12/2026. Build 74/74 com aviso de ESLint ausente. Nove testes da porta editorial passaram. Playwright em computador e telemóvel conferiu 22 destinos no índice, 10 perguntas idênticas no HTML e no JSON-LD, dois quadros sem transbordamento e navegação para quiz, artigos de documentos, custos, prazos e contacto. Os quadros e a checklist foram inspecionados nas capturas.

```bash
cd next-app && npm run build
cd ..
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --artigo next-app/content/blog/como-tirar-cidadania-portuguesa.mdx \
  --url https://www.cidadaniaevisto.com.br/blog/como-conseguir-cidadania-portuguesa \
  --html-dir next-app/.next/server/app \
  --revisao docs/planejamento/auditoria-a1/GUIA-REVISAO-FINAL.json \
  --termos 'posso pedir a cidadania portuguesa por conta própria;qual via pode ser mais rápida;taxa do pedido|quanto custa;União Europeia;certidão de nascimento do requerente;retificação|corrigir erros em certidões;transcrição de casamento;Arquivo Distrital;Cartão de Cidadão' \
  --elementos 'checklist;quiz de elegibilidade;índice do guia;atualizado em;Kathia Vianna;pedir uma avaliação do seu caso' \
  --maximo 0 --saida relatorio.md
```

**Código de saída 0.** O relatório abaixo conserva também a triagem lexical. «Só citado» na triagem e links oficiais distintos são revistos pelo registo exato. O índice de formulários e a notícia de volume de pedidos não são necessários para responder sobre canais ou espera individual.

# Relatório de lacunas

Revisão por evidências · 0 ocorrência(s)

## como-tirar-cidadania-portuguesa.mdx

### Concorrente: https://www.cidadaniaevisto.com.br/blog/como-conseguir-cidadania-portuguesa

Extensão: nós 6403 palavras, ele 3336. Atualizado: nós 2026-12-02, ele 2026-09-25T13:37:38.806Z.

Cabeçalhos: 16 tratados, 5 só citados, **0 lacunas**. Perguntas: 6 tratadas, 2 só citadas, **0 lacunas**.

**Só citados (rever se a resposta existe):**

- Erros de grafia e retificação de documentos
- O que pode dar errado ao tentar conseguir a cidadania portuguesa — e como evitar
- Preciso de assessoria ou posso conseguir a cidadania portuguesa sozinho?
- Qual é o caminho mais rápido para conseguir cidadania europeia sendo brasileiro?
- Próximo passo: cada caso tem suas particularidades
- Preciso de assessoria ou posso conseguir a cidadania portuguesa sozinho?
- Qual é o caminho mais rápido para conseguir cidadania europeia sendo brasileiro?

**Fontes oficiais que ele cita e nós não:**

- irn.justica.gov.pt/nacionalidade
- irn.justica.gov.pt/noticias-do-irn/nacionalidade-irn-recebeu-mais-de-1-5-milhoes-de-pedidos-em-5-anos

**Termos obrigatórios (lidos por uma pessoa no corpo do concorrente):**

- OK    posso pedir a cidadania portuguesa por conta própria
- OK    qual via pode ser mais rápida
- OK    taxa do pedido|quanto custa
- OK    União Europeia
- OK    certidão de nascimento do requerente
- OK    retificação|corrigir erros em certidões
- OK    transcrição de casamento
- OK    Arquivo Distrital
- OK    Cartão de Cidadão

**Elementos que ele tem (checklist, calculadora, teste, sumário...):**

- OK    checklist
- OK    quiz de elegibilidade
- OK    índice do guia
- OK    atualizado em
- OK    Kathia Vianna
- OK    pedir uma avaliação do seu caso

**Higiene do artigo (independente do concorrente):**

- OK    marcadores {{...}} por resolver na página renderizada: 0
- OK    FAQ visível: 10 perguntas; FAQPage no JSON-LD: 10 (texto e ordem)
- OK    links internos sem destino: 0
- OK    promessas ou claims de posicionamento: 0

As coincidências lexicais e os links do concorrente acima servem de triagem.

### Cobertura verificada contra https://www.cidadaniaevisto.com.br/blog/como-conseguir-cidadania-portuguesa

- VALIDADA [supera] · Quais são as vias para conseguir a cidadania portuguesa? → /blog/como-tirar-cidadania-portuguesa · 2. Qual é a sua via
  - Resposta «Um brasileiro pode pedir por filiação, como neto de português, por casamento ou união estável, ou por naturalização por residência»
  - Condição «A lei prevê modalidades próprias»
  - Próximo passo «Abra a página da via que corresponde ao seu caso»
  - Fonte Lei da Nacionalidade, arts. 1.º, 3.º e 6.º · https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975
  - Cotejo em «Quais são as vias para conseguir a cidadania portuguesa?» · Organiza as vias principais e liga a leituras específicas.
  - Ganho · A tabela resolve a dúvida sobre o bisneto sem sugerir atribuição direta ou promessa de deferimento. · «Naturalização que o Governo pode conceder ao descendente de terceiro grau»
- VALIDADA [supera] · Quanto tempo demora o processo de cidadania portuguesa em 2026? → /blog/como-tirar-cidadania-portuguesa · 4. Prazos
  - Resposta «A espera varia conforme a modalidade e o serviço que analisa o pedido»
  - Condição «sujeitos ao serviço e ao mês do quadro»
  - Próximo passo «comece por verificar o estado e se foi emitida alguma notificação»
  - Fonte Portal da Justiça — consulta individual do estado; não é fonte para os números da fila · https://justica.gov.pt/Servicos/Consultar-estado-do-processo-de-nacionalidade
  - Cotejo em «Quanto tempo demora o processo de cidadania portuguesa em 2026?» · Distingue conservatórias, datas em análise e meses de distância; oferece um recorte datado.
  - Ganho · Separa o que o leitor pode verificar no processo individual e o que a compilação permite inferir. Identifica a falta de acesso público ao original. · «O original de outubro não está disponível para consulta pública»
- VALIDADA [supera] · Como funciona a cidadania portuguesa por neto em 2026? → /blog/como-tirar-cidadania-portuguesa · Netos de portugueses
  - Resposta «com nacionalidade portuguesa originária que não a tenha perdido»
  - Condição «Para pedidos já pendentes na data da alteração legislativa, confira primeiro a regra transitória»
  - Próximo passo «comece pela certidão de nascimento da sua mãe»
  - Fonte Lei da Nacionalidade, art. 1.º, n.os 1 e 3, art. 6.º, n.º 1, als. c) a h), e n.º 10 · https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975
  - Cotejo em «Para neto de português e FAQ sobre netos» · Identifica o ascendente português, a ligação efetiva e documentos. A FAQ resume parte das condições da lei nova.
  - Ganho · Liga a explicação da lei nova à prova das três gerações e demonstra como identificar a certidão em falta. · «É ela que permite comprovar a ligação entre a sua mãe e o seu avô»
- VALIDADA [supera] · Preciso de assessoria ou posso conseguir a cidadania portuguesa sozinho? → /blog/como-tirar-cidadania-portuguesa · Posso pedir a cidadania portuguesa por conta própria?
  - Resposta «pode apresentar o pedido sem contratar advogado, pelo canal disponível para a sua via»
  - Condição «Só há dispensa se a impossibilidade física prolongada ou permanente estiver comprovada e o agente também não puder deslocar-se para recolher a declaração»
  - Próximo passo «Confira se o canal aceita o seu pedido antes de expedir originais»
  - Fonte Regulamento, art. 31.º; Lei da Nacionalidade, art. 17.º; Portaria 344/2023 (ligações na secção) · https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175-180718715
  - Cotejo em «FAQ sobre apresentar sozinho» · Indica os canais disponíveis a particulares, sem detalhar a cumulação de condições para dispensar presença no consulado.
  - Ganho · Distingue os canais, explica a condição consular e orienta quando uma consulta faz sentido, sem tratar advogado como condição geral. · «a presença física do requerente é a regra»
- VALIDADA [equivale] · Quanto custa conseguir a cidadania portuguesa em 2026? → /blog/como-tirar-cidadania-portuguesa · 5. Custos
  - Resposta «a atribuição a maior custa €175 e a aquisição ou naturalização a maior custa €250»
  - Condição «Nas rubricas gerais»
  - Próximo passo «tabela de taxas e isenções por via»
  - Fonte RERN, art. 18.º, itens 2.1.1 e 2.2.1 · https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2001-34475775-131182565
  - Cotejo em «FAQ sobre custos» · Indica as taxas-base e oferece uma calculadora estadual de documentos, vantagem própria dessa referência.
- VALIDADA [supera] · A cidadania portuguesa dá direito a morar em qualquer país da União Europeia? → /blog/como-tirar-cidadania-portuguesa · Posso morar noutro país da União Europeia?
  - Resposta «a nacionalidade portuguesa dá acesso às regras de livre circulação dos cidadãos da União Europeia»
  - Condição «Para estadas superiores a três meses, as condições e os registos variam segundo o país e a situação da pessoa»
  - Próximo passo «verifique as regras para o seu perfil»
  - Fonte Your Europe — direito de residência dos cidadãos europeus · https://europa.eu/youreurope/citizens/residence/residence-rights/index_pt.htm
  - Cotejo em «FAQ sobre residência na UE» · Responde diretamente com exemplos de países. Não explicita as condições acima de três meses.
  - Ganho · Diz o que muda para trabalhador, estudante ou pessoa sem atividade, com o passo oficial seguinte. · «se vai trabalhar, estudar ou viver sem atividade profissional»
- VALIDADA [supera] · Qual é o caminho mais rápido para conseguir cidadania europeia sendo brasileiro? → /blog/como-tirar-cidadania-portuguesa · Qual via pode ser mais rápida no meu caso?
  - Resposta «separe o tempo de preparação da espera depois da entrega»
  - Condição «Só compare vias cujos requisitos você pode comprovar»
  - Próximo passo «anote essa etapa antes de comparar as filas»
  - Fonte Lei da Nacionalidade, arts. 1.º e 3.º, para elegibilidade nos dois percursos do exemplo · https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975
  - Cotejo em «FAQ sobre caminho mais rápido» · Oferece dados históricos de filas de filhos e netos, sem mostrar como comparar os atos prévios de duas vias aplicáveis à mesma pessoa.
  - Ganho · Mostra por que a preparação documental pode mudar a ordem das opções de uma pessoa, sem prometer qual pedido será decidido primeiro. · «a via pelo casamento ainda depende de verificar a transcrição»
- VALIDADA [supera] · A cidadania portuguesa por casamento exige tempo de união? → /blog/como-tirar-cidadania-portuguesa · Casamento e união de facto
  - Resposta «mais de três anos e que a declaração seja prestada enquanto o casamento subsiste»
  - Condição «exige mais de três anos à data da declaração e uma decisão judicial de reconhecimento emitida pelo tribunal competente»
  - Próximo passo «confirme se o casamento já consta do registo civil português»
  - Fonte Lei da Nacionalidade, art. 3.º, n.os 1, 3 e 4 · https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975
  - Cotejo em «FAQ sobre tempo de união» · Distingue casamento e união e aponta a etapa do registo.
  - Ganho · Acrescenta quando a declaração deve ser feita e explica o papel da decisão brasileira confirmada em Portugal, prática já validada. · «serve a decisão judicial brasileira confirmada em Portugal»
- VALIDADA [supera] · Qual certidão comprova cada elo quando o progenitor intermediário nasceu no Brasil? → /blog/como-tirar-cidadania-portuguesa · Netos de portugueses
  - Resposta «É ela que permite comprovar a ligação entre a sua mãe e o seu avô»
  - Condição «Se o progenitor nasceu no estrangeiro, a certidão dele deve ser apresentada»
  - Próximo passo «comece pela certidão de nascimento da sua mãe»
  - Fonte Regulamento, arts. 10.º-A, n.º 3, e 37.º, e instruções do Modelo 1D (05/2026) · https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175-180718696
  - Cotejo em «Para neto de português» · Lista três gerações; a utilidade aumenta ao distinguir o que prova cada certidão e qual documento ainda obter.
  - Ganho · Evita começar pelo documento já identificável e torna a lacuna documental visível num caso familiar concreto. · «Os serviços podem obter o assento quando conseguirem identificá-lo»
- VALIDADA [supera] · O que devo decidir antes de encomendar certidões? → /blog/como-tirar-cidadania-portuguesa · Checklist antes de encomendar certidões
  - Resposta «Escolha a via e o regime»
  - Condição «Se já havia um procedimento pendente em 19 de maio de 2026»
  - Próximo passo «guarde os comprovativos da apresentação antes de aplicar uma lista feita para a lei nova»
  - Fonte Lei Orgânica n.º 1/2026, art. 7.º, n.º 2, para a escolha do regime na etapa 1 · https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975
  - Cotejo em «Documentos e chamada para a checklist» · Oferece uma checklist externa de descendência. Uma sequência pública pode orientar a primeira decisão sem sair do guia.
  - Ganho · Checklist web começa pela via e pelo regime, e orienta o leitor a verificar o que já tem antes de comprar certidões. · «Anote a divergência concreta antes de encomendar uma nova via ou pedir retificação»
- VALIDADA [supera] · Períodos separados de residência legal contam para brasileiros? → /blog/como-tirar-cidadania-portuguesa · Naturalização por residência
  - Resposta «a lei permite somar períodos seguidos ou interpolados»
  - Condição «que decorram num intervalo máximo de nove anos»
  - Próximo passo «Faça a linha do tempo com os comprovativos de cada período»
  - Fonte Lei da Nacionalidade, art. 15.º, n.os 1 e 3 · https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975
  - Cotejo em «Cidadania portuguesa por naturalização» · Explica os sete anos da modalidade geral. A soma de períodos com intervalos é uma necessidade ligada à mesma decisão.
  - Ganho · Explica como organizar períodos interrompidos antes de contar elegibilidade. · «Faça a linha do tempo com os comprovativos de cada período»
- VALIDADA [equivale] · Vou perder a nacionalidade brasileira se me tornar português? → /blog/como-tirar-cidadania-portuguesa · Vou perder a nacionalidade brasileira se me tornar português?
  - Resposta «A simples aquisição da nacionalidade portuguesa não causa a perda da nacionalidade brasileira»
  - Condição «Se o seu caso envolve uma renúncia anterior ou uma terceira nacionalidade»
  - Próximo passo «consulte o guia sobre dupla nacionalidade»
  - Fonte Emenda Constitucional brasileira n.º 131/2023, art. 1.º, que altera o art. 12, § 4.º da Constituição · https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc131.htm
  - Cotejo em «O que a cidadania portuguesa garante ao brasileiro» · O bloco foca os benefícios europeus. A outra referência editorial trata expressamente a perda da nacionalidade brasileira.

### Decisão final do artigo

**Entre os melhores artigos encontrados na internet para esta pergunta, este é o melhor?**

**É o artigo que eu escolheria recomendar ao leitor e citar como referência?**

- Melhor entre os consultados · Sim
- Recomendaria e citaria · Sim
- Pesquisa · como tirar cidadania portuguesa brasileiros 2026 guia requisitos documentos netos prazos
- Alternativa · https://examenacionalidade.pt/br/guia/nacionalidade-portuguesa-para-brasileiros
- Comparação final · Para um brasileiro que precisa escolher uma via e decidir o próximo passo, escolheria este guia. A Cidadania e Visto é mais útil para obter uma estimativa estadual com calculadora. O Exame Nacionalidade explica dupla nacionalidade e caminhos do Brasil em linguagem direta. A ViannaLegal combina regra transitória, quadro de prova por geração, distinção dos canais e da presença consular, e exemplo que separa a preparação da fila. Cada exceção determinante tem fonte oficial próxima e o leitor tem um próximo passo sem depender de contratar assistência.
- Ganhos verificados · apresentar-pedido-por-conta-propria, certidao-que-prova-cada-elo, comparar-vias-nacionalidade, residir-na-uniao-europeia

**FINALIZADO.**
