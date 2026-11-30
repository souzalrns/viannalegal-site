# Blueprint: site de cidadania portuguesa para uma advogada, com alto tráfego e alta credibilidade

Criado em 30/11/2026, a pedido do Luiz. Desenho do zero, sem limite de tamanho, em quatro partes: (1) estrutura, (2) artigos com títulos e extensão, (3) perguntas, (4) outros pontos. No fim, um roteiro de 12 meses.

**Como ler os números.** As extensões (palavras) são metas editoriais por tipo de página, não uma regra do Google. O que o Google pede é cobrir a dúvida por inteiro, com fonte. Texto longo sem substância prejudica. As metas de tráfego não aparecem porque dependem de dados que ainda não temos; aparecem indicadores a acompanhar.

**Regra do projeto que vale para tudo:** texto de lei só de `docs/fontes`; prática do escritório só com resposta da Kathia (ver REGISTO em `docs/DUVIDAS.md`).

---

## 0. Tese: o que faz um site jurídico ter tráfego e ser confiável

1. **Confiança primeiro.** Conteúdo jurídico é tema «YMYL» (afeta vida, dinheiro, direitos), em que o Google exige mais. Guias de qualidade para o setor apontam: texto escrito ou revisto por advogado habilitado, atualizado com regularidade, com fontes e autor identificado. Anonimato («Admin», «Equipe») é o erro mais comum.
2. **Cobertura por intenção.** Quem pesquisa cidadania faz dezenas de perguntas diferentes antes de contratar. Um site com 60 páginas cobre a via; um com 190 cobre o caminho inteiro (dúvida, documento, custo, prazo, medo, depois).
3. **Atualidade como vantagem.** A Lei Orgânica 1/2026 mudou o cenário. Quem atualiza com data, fonte e linguagem clara vira referência; quem repete texto de 2024 perde.
4. **Prova social sem violar a Ordem.** Credibilidade não se faz com promessas nem números sem prova. Faz-se com identidade verificável (cédula, Ordem), fontes oficiais citadas, método à vista e opiniões reais de clientes, no formato que a Ordem permitir (a confirmar com a Kathia).
5. **Tráfego sem lixo.** Em 2025–2026, relatos do setor indicam que as atualizações de núcleo do Google penalizaram sites jurídicos com texto genérico produzido em massa sem revisão de advogado. Ritmo de publicação sem revisão é risco, não vantagem.

---

## 1. Estrutura do site

### 1.1 Princípio
Três camadas: **pilares** (guias longos que respondem à intenção principal), **clusters** (uma página por dúvida específica, ligada ao pilar) e **ferramentas e provas** (quiz, calculadoras, checklists, página da advogada). Todo cluster liga ao pilar e a 2 a 4 irmãos; todo pilar lista os seus clusters.

### 1.2 Mapa de páginas (menu principal)
| Secção | Endereço | Função |
|---|---|---|
| Início | / | Escolher a via em 10 segundos (quiz curto), prova de credibilidade, últimas atualizações |
| Descubra a sua via | /descubra-sua-via | Quiz de elegibilidade e árvore de decisão; leva ao pilar certo |
| Vias | /cidadania-portuguesa/<via> | Pilares: descendência, casamento, residência, nascidos em Portugal, filhos, netos, bisnetos |
| Documentos | /documentos | Hub: lista por via, apostila, tradução, certidões, criminal, validade, busca em arquivos |
| Custos e prazos | /custos e /prazos | Hubs com tabela oficial e data de atualização |
| Lei | /lei | Lei anotada, Lei Orgânica 1/2026, regulamentação, histórico legislativo |
| Guias | /guias | Cada tema como biblioteca navegável (os 190 artigos agrupados) |
| Depois da aprovação | /depois-da-aprovacao | Passaporte, CC, inscrição, direitos, impostos |
| Notícias e atualizações | /atualizacoes | Série mensal do IRN, mudanças legais, datas |
| Perguntas frequentes | /perguntas | Banco pesquisável com 227+ perguntas, cada uma com resposta curta e link ao guia |
| Glossário | /glossario | 40 termos (atribuição, aquisição, apostila, transcrição, inteiro teor…) |
| Quem somos | /kathia-vianna | Página da advogada, credenciais, método, como trabalha |
| Contacto | /contato | Formulário, WhatsApp, horário, política de resposta |
| Rodapé | | Termos, privacidade, política editorial, como corrigimos erros, lista de cidades atendidas |

### 1.3 Páginas de confiança (obrigatórias)
- **Página da advogada** com nome completo, número da cédula, ano de inscrição verificável no site da Ordem, formação, anos de atuação (sem arredondar para cima), foto, áreas, onde atende. Ligação para o registo da Ordem.
- **Política editorial:** quem escreve, quem revê, de onde vêm as fontes, como se atualiza, como se corrige. Data de «última revisão» em cada artigo.
- **Fontes oficiais** no fim de cada artigo e página de índice de fontes (Diário da República, IRN, Portal da Justiça, AIMA, CNJ).
- **Aviso jurídico claro** (informação geral, não é consulta) e política de privacidade (RGPD/LGPD).
- **Ficha de autor** em todo artigo: autora, revisora, data de publicação, data de revisão.

### 1.4 Padrão de artigo (o mesmo para os 190)
1. Resposta direta em 2 a 3 frases no topo (serve para o Google e para IA).
2. Índice clicável.
3. O que a lei diz (citação curta, artigo, link para a fonte).
4. Passo a passo ou tabela.
5. Camada de prática (marcada como «prática do escritório», só com validação).
6. Erros comuns.
7. Perguntas frequentes (3 a 6, com marcação FAQ).
8. Links internos (pilar, 2 a 4 irmãos, ferramenta).
9. Fontes.
10. Chamada para contacto discreta (sem promessa de prazo ou resultado).

### 1.5 Regras técnicas de arquitetura
- Endereços curtos, sem datas no endereço (para não envelhecer); a data fica no texto e em «atualizado em».
- Um assunto, uma página (sem duas páginas a disputar a mesma busca). Antes de criar página nova, verificar canibalização no Search Console.
- Todo endereço antigo que rankeia mantém-se ou ganha redirecionamento 301 (regra já aplicada na migração).
- Dados estruturados: FAQPage, Article, BreadcrumbList, Person (advogada), LegalService/Attorney, Organization.

---

## 2. Artigos: títulos e extensão

**Total proposto: 190 peças, cerca de 367,700 palavras**, mais 40 termos de glossário (~200 palavras cada, 8.000) e as páginas de ferramentas. Prioridade: P0 = escrever primeiro (fecha a base e atende a procura que já aparece); P1 = segunda fase; P2 = completar; P3 = baixa procura, escrever por último.

| Prioridade | Peças | Palavras |
|---|---|---|
| P0 | 55 | 137,300 |
| P1 | 67 | 128,500 |
| P2 | 55 | 85,700 |
| P3 | 13 | 16,200 |

**Extensões-padrão por tipo:** Pilar 3.000 a 5.000 · Cluster principal 2.000 a 3.500 · Cluster de apoio 1.200 a 2.000 · Resposta rápida 600 a 1.200 · Atualização 500 a 900 · Glossário 150 a 300.


### A. Pilares (os 12 guias que sustentam o site)

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Cidadania portuguesa em 2026: todas as vias e como escolher a sua | 5,000 | Pilar | P0 |
| 2 | Cidadania portuguesa por descendência: filhos, netos e bisnetos | 4,500 | Pilar | P0 |
| 3 | Cidadania portuguesa por casamento ou união de facto: guia completo | 4,000 | Pilar | P0 |
| 4 | Naturalização por residência: requisitos, prazos e passo a passo | 4,000 | Pilar | P1 |
| 5 | Nascidos em Portugal, filhos de estrangeiros: como adquirir a nacionalidade | 3,000 | Pilar | P1 |
| 6 | Documentos para a cidadania portuguesa: lista por via e como obter cada um | 4,500 | Pilar | P0 |
| 7 | Quanto custa a cidadania portuguesa: taxas oficiais, apostilas e outros custos | 3,500 | Pilar | P0 |
| 8 | Prazos do IRN, fila de pedidos e como acompanhar o seu processo | 3,500 | Pilar | P0 |
| 9 | Lei da Nacionalidade anotada, artigo a artigo (com a Lei Orgânica 1/2026) | 5,000 | Pilar | P0 |
| 10 | Cidadania portuguesa morando no Brasil: canais, consulados e procuração | 3,500 | Pilar | P0 |
| 11 | Pedido recusado ou parado: motivos, recurso e o que fazer | 3,000 | Pilar | P1 |
| 12 | Depois da aprovação: passaporte, cartão de cidadão e inscrição consular | 3,000 | Pilar | P1 |

### B. Filhos de português

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Filho de português nascido no Brasil: como pedir a nacionalidade | 2,500 | Cluster | P0 |
| 2 | Inscrição ou transcrição do nascimento: qual escolher | 1,800 | Cluster | P0 |
| 3 | Filho maior de idade: passo a passo e documentos | 2,000 | Cluster | P1 |
| 4 | Filho menor de idade: quem pede e como | 2,000 | Cluster | P1 |
| 5 | Filho nascido fora do casamento de pai ou mãe portugueses | 1,500 | Cluster | P2 |
| 6 | Filhos de pais separados: o pedido muda? | 1,400 | Cluster | P2 |
| 7 | Pai ou mãe falecidos: como pedir a nacionalidade | 1,600 | Cluster | P1 |
| 8 | Pai que nunca registou o filho: o que fazer | 1,400 | Cluster | P2 |
| 9 | Pai que se naturalizou português depois do nascimento do filho | 1,400 | Cluster | P2 |
| 10 | Filho de português ao serviço do Estado português no estrangeiro | 1,200 | Cluster | P2 |
| 11 | Filho adotado por português: o que a lei diz | 1,400 | Cluster | P2 |
| 12 | Filho de português que perdeu a nacionalidade | 1,600 | Cluster | P2 |

### C. Netos

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Neto de português: quem tem direito e quais os requisitos | 3,500 | Cluster | P0 |
| 2 | Documentos para netos de portugueses: checklist completo | 2,500 | Cluster | P0 |
| 3 | Ligação efetiva à comunidade nacional: o que a lei diz e como se comprova | 2,800 | Cluster | P0 |
| 4 | Neto de português: passo a passo do pedido | 2,500 | Cluster | P1 |
| 5 | Avô português que perdeu a nacionalidade: o neto ainda tem direito? | 2,000 | Cluster | P1 |
| 6 | Avô português naturalizado brasileiro: o que muda | 1,800 | Cluster | P1 |
| 7 | Avô nascido em Macau, Goa ou nas antigas colónias | 2,000 | Cluster | P2 |
| 8 | Avô falecido: como reunir os documentos | 1,500 | Cluster | P2 |
| 9 | Como encontrar a certidão de nascimento do avô em Portugal | 2,200 | Cluster | P0 |
| 10 | Não sei a freguesia do meu avô: como descobrir | 1,800 | Cluster | P1 |
| 11 | Erros de nome nos documentos do avô: como resolver | 1,800 | Cluster | P1 |
| 12 | Neto menor de idade: o pedido muda? | 1,400 | Cluster | P2 |
| 13 | Pai já é cidadão português: o filho pede como filho ou como neto? | 1,500 | Cluster | P2 |
| 14 | Filho versus neto: diferenças no processo | 1,500 | Cluster | P1 |
| 15 | Árvore genealógica para a cidadania: como montar e erros comuns | 2,200 | Cluster | P1 |
| 16 | Neto precisa de ir a Portugal? | 1,200 | Resposta rápida | P1 |

### D. Bisnetos

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Bisneto de português: o que a lei prevê em 2026 | 3,000 | Cluster | P0 |
| 2 | Bisneto: residência legal de 5 anos em Portugal, o que significa | 2,200 | Cluster | P0 |
| 3 | Bisneto: documentos necessários | 2,000 | Cluster | P1 |
| 4 | Bisneto: a via do pai ou da mãe primeiro | 1,800 | Cluster | P1 |
| 5 | Bisneto que vive no Brasil: como se preparar | 1,800 | Cluster | P2 |
| 6 | Bisavô nascido em Portugal: por onde começar | 1,500 | Cluster | P1 |
| 7 | Bisneto ou neto: qual via compensa | 1,600 | Cluster | P2 |
| 8 | Bisnetos e as mudanças de 2026: perguntas e respostas | 1,500 | Resposta rápida | P1 |

### E. Cônjuges e união de facto

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Casar com português dá direito à nacionalidade? Requisitos | 3,000 | Cluster | P0 |
| 2 | Três anos de casamento: como se conta e como se prova | 2,000 | Cluster | P0 |
| 3 | União de facto: decisão judicial de reconhecimento, passo a passo | 2,500 | Cluster | P0 |
| 4 | União estável do Brasil vale em Portugal? | 1,800 | Cluster | P0 |
| 5 | Transcrição do casamento em Portugal: o que é e como se faz | 2,200 | Cluster | P0 |
| 6 | Documentos para o pedido por casamento | 2,200 | Cluster | P0 |
| 7 | Oposição à aquisição por casamento: o que é e quando não existe | 1,800 | Cluster | P1 |
| 8 | Casamento com mais de seis anos ou com filhos comuns | 1,500 | Cluster | P2 |
| 9 | Separação ou divórcio durante o pedido | 1,600 | Cluster | P1 |
| 10 | Falecimento do cônjuge português durante o pedido | 1,400 | Cluster | P2 |
| 11 | Casamento anulado ou declarado nulo: o que a lei prevê | 1,200 | Cluster | P2 |
| 12 | Casamento celebrado no estrangeiro: como pedir a transcrição | 1,600 | Cluster | P1 |
| 13 | Prazo do pedido por casamento: quanto tempo leva | 1,500 | Cluster | P0 |
| 14 | Cônjuge precisa de saber português? | 1,200 | Resposta rápida | P1 |

### F. Nascidos em Portugal, filhos de estrangeiros

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Nasci em Portugal: sou português? | 2,200 | Cluster | P1 |
| 2 | Filhos de estrangeiros nascidos em Portugal: as três vias do artigo 1.º | 2,500 | Cluster | P1 |
| 3 | Residência legal dos pais há 5 anos: como se prova | 1,600 | Cluster | P2 |
| 4 | Menor nascido em Portugal: naturalização e escolaridade | 1,800 | Cluster | P2 |
| 5 | Nascido em Portugal sem outra nacionalidade | 1,400 | Cluster | P2 |
| 6 | Pedido de nacionalidade para filho nascido em Portugal: taxas e gratuitidade | 1,400 | Cluster | P2 |
| 7 | Recém-nascido exposto: presunção de nascimento em Portugal | 900 | Resposta rápida | P3 |
| 8 | Filhos de estrangeiros nascidos em Portugal: perguntas frequentes | 1,500 | Resposta rápida | P2 |

### G. Residência e naturalização

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Naturalização: 7 anos ou 10 anos de residência, quem tem cada prazo | 2,500 | Cluster | P1 |
| 2 | Como se conta o prazo de residência legal | 2,000 | Cluster | P1 |
| 3 | Teste ou certificado de português: o que a lei exige | 2,200 | Cluster | P1 |
| 4 | Conhecimento da cultura, da história e dos símbolos nacionais | 1,500 | Cluster | P2 |
| 5 | Capacidade para assegurar a subsistência: o que conta | 1,500 | Cluster | P2 |
| 6 | Condenação criminal e naturalização: pena superior a 3 anos | 2,200 | Cluster | P1 |
| 7 | Registo criminal: quais países e quais certificados | 2,000 | Cluster | P0 |
| 8 | Apátridas: naturalização com 4 anos de residência | 1,200 | Cluster | P3 |
| 9 | Menor acolhido em instituição: o que a lei prevê | 1,200 | Cluster | P3 |
| 10 | Serviços relevantes ao Estado português | 1,000 | Cluster | P3 |
| 11 | Reaquisição: quem perdeu a nacionalidade portuguesa | 1,600 | Cluster | P2 |
| 12 | Cidadãos da CPLP: presunção de língua e prazos | 1,600 | Cluster | P1 |
| 13 | Cidadania portuguesa para quem mora em Portugal | 2,200 | Cluster | P1 |
| 14 | Ausências de Portugal durante o prazo de residência | 1,400 | Cluster | P2 |

### H. Documentos

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Certidão de nascimento brasileira para a cidadania: inteiro teor e apostila | 2,500 | Cluster | P0 |
| 2 | Cópia reprográfica da certidão: o que é e quando é necessária | 1,500 | Cluster | P1 |
| 3 | Apostila de Haia no Brasil: o que é, onde fazer e como confirmar | 2,200 | Cluster | P0 |
| 4 | Tradução certificada: quando é preciso e quem pode fazer | 2,000 | Cluster | P0 |
| 5 | Antecedentes criminais do Brasil para Portugal: passo a passo | 2,500 | Cluster | P0 |
| 6 | Antecedentes criminais de outros países de residência | 1,500 | Cluster | P2 |
| 7 | Prazo de validade dos documentos: o que se pratica e o que a lei diz | 2,200 | Cluster | P0 |
| 8 | Como pedir certidões portuguesas (nascimento, casamento, óbito) | 2,500 | Cluster | P0 |
| 9 | Certidão permanente online de Portugal: como funciona | 1,500 | Cluster | P2 |
| 10 | Corrigir erros em certidões brasileiras | 2,000 | Cluster | P1 |
| 11 | Corrigir erros em certidões portuguesas | 1,800 | Cluster | P1 |
| 12 | Divergências de nome entre documentos: como explicar no pedido | 1,800 | Cluster | P1 |
| 13 | Documentos perdidos ou destruídos: como reconstituir | 2,000 | Cluster | P1 |
| 14 | Registos antigos escritos à mão: como ler (paleografia) | 1,800 | Cluster | P2 |
| 15 | Documentos digitais ou físicos: o que o IRN aceita | 1,500 | Cluster | P1 |
| 16 | Procuração para o pedido de nacionalidade: modelo do IRN e reconhecimento | 2,200 | Cluster | P0 |
| 17 | Documento de identificação do requerente: RG, passaporte e prazos | 1,500 | Cluster | P1 |
| 18 | Certidão de óbito para a cidadania: quando é necessária | 1,400 | Cluster | P2 |
| 19 | Certidão de casamento dos pais: transcrição quando aplicável | 1,500 | Cluster | P2 |
| 20 | Documentos emitidos fora do Brasil: legalização e apostila | 1,500 | Cluster | P2 |
| 21 | Busca de documentos em arquivos portugueses: como funciona | 2,000 | Cluster | P1 |
| 22 | Pesquisa genealógica em Portugal: arquivos, paróquias e registos | 2,500 | Cluster | P1 |

### I. Pedido, canais e processo

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Onde pedir a nacionalidade: online, balcão, correio ou consulado | 2,200 | Cluster | P0 |
| 2 | Pedido online no portal da nacionalidade: o que o advogado faz | 2,000 | Cluster | P0 |
| 3 | Pedir a partir do Brasil ou a partir de Portugal: comparação | 2,200 | Cluster | P0 |
| 4 | Consulados de Portugal no Brasil: lista, funções e jurisdição | 2,000 | Cluster | P0 |
| 5 | Presença pessoal no consulado: o que a lei prevê | 1,200 | Cluster | P2 |
| 6 | Recolha de dados biométricos: o que é e onde se faz | 1,600 | Cluster | P1 |
| 7 | Entrevista no IRN: existe? | 1,400 | Cluster | P1 |
| 8 | Como pagar a taxa do pedido | 1,400 | Cluster | P1 |
| 9 | Etapas do processo, do pedido à decisão | 2,500 | Cluster | P0 |
| 10 | Código de acompanhamento e consulta online do pedido | 1,800 | Cluster | P0 |
| 11 | O que fazer se o IRN pedir documentos adicionais | 1,500 | Cluster | P1 |
| 12 | Atualizar dados no processo (morada, contacto, estado civil) | 1,200 | Cluster | P2 |
| 13 | Pedido de urgência no IRN: quando é possível | 2,000 | Cluster | P0 |
| 14 | Quem tem 75 anos ou mais: pedido de prioridade | 1,500 | Cluster | P1 |

### J. Taxas, custos e prazos

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Taxa de atribuição: quanto se paga e quem está isento | 1,800 | Cluster | P0 |
| 2 | Taxa de aquisição (casamento e naturalização): valores e isenções | 1,800 | Cluster | P0 |
| 3 | Quando o pedido é gratuito: o artigo 10.º do RERN | 1,500 | Cluster | P1 |
| 4 | Custos totais por via, com tabela por item (taxas, apostilas, traduções, certidões) | 2,500 | Cluster | P0 |
| 5 | Quanto tempo demora a nacionalidade por via (quadro do IRN) | 2,200 | Cluster | P0 |
| 6 | Quantos pedidos pendentes há no IRN | 1,500 | Cluster | P1 |
| 7 | Como acelerar o processo de forma legítima | 1,800 | Cluster | P1 |
| 8 | Processo parado há anos: lista de verificação | 2,000 | Cluster | P1 |
| 9 | Pedidos feitos antes de 19 de maio de 2026: que lei se aplica | 2,200 | Cluster | P0 |
| 10 | Como provar a data do pedido (protocolo) | 1,800 | Cluster | P0 |

### K. Decisão, recurso e perda

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Por que a cidadania portuguesa é indeferida | 2,200 | Cluster | P1 |
| 2 | Como recorrer do indeferimento | 2,200 | Cluster | P1 |
| 3 | Posso pedir de novo depois de um indeferimento? | 1,400 | Cluster | P2 |
| 4 | Oposição à aquisição da nacionalidade (artigos 9.º e 10.º) | 2,000 | Cluster | P1 |
| 5 | Nulidade da nacionalidade: documentos falsos e falsas declarações | 1,600 | Cluster | P1 |
| 6 | Consolidação da nacionalidade ao fim de 10 anos | 1,400 | Cluster | P2 |
| 7 | Perda da nacionalidade portuguesa: casos previstos | 1,600 | Cluster | P2 |
| 8 | Renúncia à nacionalidade portuguesa | 1,000 | Resposta rápida | P3 |
| 9 | Presunção de condenação criminal e o papel do Ministério Público | 1,800 | Cluster | P2 |
| 10 | Suspensão da instrução do pedido: quando acontece | 1,200 | Cluster | P3 |

### L. Depois da aprovação

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Passaporte português: como pedir, prazos e valores | 2,200 | Cluster | P0 |
| 2 | Cartão de cidadão: como pedir a partir do Brasil e em Portugal | 2,000 | Cluster | P1 |
| 3 | Inscrição consular: o que é e quando fazer | 1,500 | Cluster | P1 |
| 4 | Mudança de nome depois da aprovação | 1,500 | Cluster | P2 |
| 5 | Transmissão da nacionalidade aos filhos | 2,000 | Cluster | P1 |
| 6 | Votar em Portugal e nas eleições europeias | 1,400 | Cluster | P2 |
| 7 | Trabalhar e viver na União Europeia com a cidadania portuguesa | 2,000 | Cluster | P1 |
| 8 | Estudar na Europa com a cidadania portuguesa | 1,800 | Cluster | P2 |
| 9 | Saúde em Portugal e cartão europeu de seguro de doença | 1,800 | Cluster | P2 |
| 10 | Manter a cidadania ativa: o que a lei exige | 1,200 | Cluster | P2 |
| 11 | Documentos portugueses depois da aprovação: o que renovar e quando | 1,400 | Cluster | P3 |
| 12 | Mudar-se para Portugal depois da aprovação: primeiros passos | 2,200 | Cluster | P2 |

### M. Dupla nacionalidade, impostos e direitos

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Dupla nacionalidade Brasil e Portugal: o que muda | 2,200 | Cluster | P0 |
| 2 | Perde-se a nacionalidade brasileira ao ter a portuguesa? | 1,500 | Cluster | P1 |
| 3 | Impostos em Portugal para novos cidadãos: IRS e IFICI | 2,200 | Cluster | P1 |
| 4 | Comprar imóvel em Portugal com a cidadania: IMT e Imposto do Selo | 2,000 | Cluster | P1 |
| 5 | Cidadania portuguesa e herança | 1,800 | Cluster | P2 |
| 6 | Serviço militar e a cidadania portuguesa | 1,500 | Cluster | P2 |
| 7 | Investir em Portugal dá direito à cidadania? | 1,500 | Cluster | P1 |
| 8 | Trabalhar ou estudar em Portugal dá direito à cidadania? | 1,500 | Cluster | P1 |
| 9 | Viver entre o Brasil e Portugal depois da cidadania | 1,600 | Cluster | P2 |
| 10 | Vantagens e deveres da cidadania portuguesa | 2,500 | Cluster | P1 |
| 11 | Mitos e verdades sobre a cidadania portuguesa | 2,500 | Cluster | P1 |
| 12 | Cidadania portuguesa para quem tem outra nacionalidade | 1,500 | Cluster | P2 |

### N. Advogado, golpes e escolha de serviço

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Como escolher um advogado de cidadania portuguesa | 2,500 | Cluster | P0 |
| 2 | Advogado, despachante ou assessoria: quem pode fazer o quê | 2,000 | Cluster | P0 |
| 3 | Como verificar se o advogado está inscrito na Ordem dos Advogados | 1,500 | Cluster | P0 |
| 4 | Sinais de golpe em processos de cidadania portuguesa | 2,000 | Cluster | P0 |
| 5 | Posso fazer o pedido sem advogado? | 1,800 | Cluster | P1 |
| 6 | Como funciona o acompanhamento por um advogado, passo a passo | 1,800 | Cluster | P2 |

### O. Casos especiais

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Antepassados de Macau ou Goa | 2,000 | Cluster | P2 |
| 2 | Ascendente com outra nacionalidade além da portuguesa | 1,500 | Cluster | P3 |
| 3 | Ascendente ao serviço de outro Estado | 1,200 | Cluster | P3 |
| 4 | Requerente com antecedentes criminais | 2,000 | Cluster | P1 |
| 5 | Requerente maior acompanhado ou incapaz | 1,400 | Cluster | P3 |
| 6 | Requerente a cumprir pena | 1,200 | Cluster | P3 |
| 7 | Requerente que vive noutro país (nem Brasil nem Portugal) | 1,800 | Cluster | P2 |
| 8 | Descendentes de emigrantes que regressaram a Portugal | 1,500 | Cluster | P3 |
| 9 | Grafias de nome antigas: Antônio, António e variantes | 1,400 | Cluster | P2 |
| 10 | Documentos de famílias judias sefarditas: o que a lei de 2015 prevê | 1,800 | Cluster | P2 |

### P. Lei, regulamentação e atualidade (série contínua)

| # | Título | Palavras | Tipo | Prior. |
|---|---|---|---|---|
| 1 | Lei Orgânica 1/2026: o que mudou, em linguagem clara | 3,500 | Pilar | P0 |
| 2 | Regulamentação da Lei da Nacionalidade: o que já foi aprovado | 1,800 | Atualização | P0 |
| 3 | Atualização mensal do IRN: números, prazos e notícias | 900 | Atualização | P0 |
| 4 | Tabela comparativa: lei anterior e lei atual | 2,200 | Cluster | P0 |
| 5 | Perguntas mais comuns sobre a nova lei | 2,200 | Resposta rápida | P0 |
| 6 | Tribunal Constitucional e a lei da nacionalidade | 1,600 | Cluster | P2 |
| 7 | Como ler um acórdão ou despacho do IRN | 1,500 | Cluster | P3 |
| 8 | Cronologia legislativa da nacionalidade portuguesa | 2,200 | Cluster | P2 |
| 9 | Estatísticas de pedidos de nacionalidade por país | 1,500 | Atualização | P2 |
| 10 | Retificações e alterações do Diário da República, com data | 900 | Atualização | P1 |

### Q. Glossário (40 termos, ~200 palavras cada)
Atribuição · Aquisição · Naturalização · Nacionalidade originária · Ascendente de 2.º grau · Ligação efetiva à comunidade nacional · Inscrição de nascimento · Transcrição · Assento de nascimento · Inteiro teor · Cópia reprográfica · Certidão permanente · Apostila de Haia · Tradução certificada · Legalização · Conservatória dos Registos Centrais · IRN · AIMA · Registo civil · Conservador · Procuração · Emolumentos · RERN · Regulamento da Nacionalidade · Lei Orgânica · Diário da República · Declaração de retificação · Oposição à aquisição · Nulidade · Consolidação · Apátrida · Residência legal · CPLP · Registo criminal · Ministério Público · Despacho · Protocolo (data do pedido) · Código de acompanhamento · Inscrição consular · Cartão de cidadão

### R. Ferramentas (páginas que geram links e permanência)
| Ferramenta | O que faz | Base |
|---|---|---|
| Quiz «qual é a minha via» | 6 a 10 perguntas levam ao pilar certo | Árvore do `ARVORE-DE-PERGUNTAS.md` |
| Checklist de documentos por via | Gera a lista com apostila, tradução e validade, exportável | Página de documentos |
| Calculadora de datas | Conta 3 anos de casamento, 7 e 10 anos de residência, prazo do protocolo | Lei, só regras do texto |
| Tabela de custos | Soma taxas oficiais por via (sem honorários) | RERN e IRN |
| Verificador de erros de nome | Compara grafias entre certidões e aponta divergências | Prática validada |
| Modelo de árvore genealógica | Folha para preencher e levar à advogada | Artigo de árvore |
| Tradutor de termos | Glossário com busca | Glossário |
| Acompanhamento de mudanças | Alerta por e-mail quando a lei ou o IRN mudam | Série de atualizações |

---

## 3. Perguntas que o site deve responder

A lista completa de 227 perguntas, por tema e cruzada com o site atual, está em `BANCO-DE-PERGUNTAS.md`. Aqui, o que a estrutura acrescenta: **perguntas por fase da decisão**, para cobrir a pessoa que ainda não sabe o que perguntar.

### 3.1 Fase «tenho direito?» (descoberta)
Tenho direito à cidadania portuguesa? · Qual via é a mais rápida para mim? · Posso pedir por mais de uma via? · Meu avô nasceu em Portugal, é suficiente? · Preciso de saber português? · Idade, estado civil e antecedentes afetam? · Quanto tempo leva, sendo realista? · Vale a pena pedir agora ou esperar a regulamentação?

### 3.2 Fase «como começo?» (preparação)
Por onde começo? · Que documentos reúno primeiro? · Quanto custa tudo, somando taxas, apostilas e traduções? · Preciso viajar? · Como evito golpes? · Como sei se o advogado é de verdade? · Posso fazer sozinho? · Como organizo a árvore da família?

### 3.3 Fase «medo e risco» (objeções)
E se o pedido for recusado? · Posso perder a cidadania depois? · Perco a nacionalidade brasileira? · Meus documentos têm erro de nome, é problema? · Antecedentes criminais impedem? · O processo está parado, é normal? · O que acontece se eu errar um documento? · O IRN pode mudar de ideia?

### 3.4 Fase «processo em curso» (acompanhamento)
Meu pedido entrou, e agora? · Como acompanho? · O que significa cada estado? · Posso pedir urgência? · Como respondo a um pedido de documentos? · Mudei de endereço, como atualizo? · Que lei se aplica ao meu pedido? · Como provo a data do meu pedido?

### 3.5 Fase «depois da aprovação» (valor e retenção)
Passaporte, CC, inscrição consular, nome, filhos, votar, trabalhar na UE, estudar, saúde, impostos, mudar-se, manter ativa.

### 3.6 Perguntas de decisão de compra (credibilidade e conversão)
Como a advogada trabalha? · O que está e o que não está incluído? · Como é a comunicação durante o processo? · Posso falar com a advogada antes de contratar? · Como é feita a proposta de honorários (sem valores no site)? · Que resultados a advogada pode prometer? (resposta: nenhum, e explica porquê).

### 3.7 Critério para aceitar uma pergunta nova
Entra no site se (a) alguém busca, (b) a lei ou fonte oficial responde, ou a Kathia valida a prática, e (c) não repete outra página. Caso contrário, vira resposta curta dentro de um guia.

---

## 4. Outros pontos que fazem a diferença

### 4.1 Credibilidade (E-E-A-T) aplicada
- Autoria e revisão em todos os artigos, com ficha da advogada ligada ao registo da Ordem.
- Fontes oficiais citadas no texto, não só no rodapé.
- «Última revisão» visível e revisão trimestral no mínimo; revisão imediata quando a lei muda.
- Experiência demonstrável: casos descritos em termos gerais, sem dados pessoais e dentro das regras da Ordem; método de trabalho explicado.
- Autoridade externa: citações em imprensa, entrevistas, participação em eventos e comunidades, registo em diretórios (Ordem, câmaras luso-brasileiras).

### 4.2 Regras da profissão e proteção de dados
- Publicidade de advogado tem limites na Ordem (angariação de clientela, comparação, promessas): confirmar com a Ordem os limites exatos antes de publicar depoimentos, números de casos e «consulta gratuita».
- Nenhuma promessa de resultado, prazo ou aprovação.
- Nenhum honorário em tabela pública (já regra do projeto).
- RGPD e LGPD: base legal, consentimento, política de privacidade, retenção; formulário só com os dados mínimos.
- Depoimentos de clientes só com autorização escrita e sem dados identificáveis, se a Ordem permitir.

### 4.3 SEO técnico
- Velocidade (Core Web Vitals), páginas estáticas, imagens otimizadas, mobile primeiro.
- Sitemap com data de modificação, robots, canónicos, redirecionamentos 301 de tudo o que rankeia hoje.
- Dados estruturados por tipo de página.
- Português do Brasil como idioma principal (público); versão em português de Portugal só se houver público e conteúdo próprio (não duplicar).
- Ferramentas de medição: Search Console, Bing Webmaster, GA4, mapa de calor leve.

### 4.4 Busca por IA e respostas diretas
- Resposta curta no topo de cada artigo, FAQ estruturado, tabelas simples, datas e fontes: formatos que modelos de IA citam com facilidade.
- `llms.txt` atualizado (já gerado no build).
- Monitorizar, uma vez por mês, como assistentes de IA respondem a 20 perguntas-chave e se citam o site.

### 4.5 Presença local e comunidade
- Perfil no Google Business para o escritório (Portugal) e, se houver endereço físico, no Brasil.
- Canal no YouTube com vídeos de 3 a 6 minutos por pergunta, reaproveitando os artigos (ex.: «Documentos para neto»).
- Newsletter mensal (mudanças da lei, prazos do IRN) e canal de WhatsApp para avisos, com consentimento.
- Grupos e comunidades de descendentes: participação útil, sem publicidade.

### 4.6 Links e autoridade externa
- Conteúdo que as pessoas citam: tabelas oficiais comentadas, cronologia legislativa, estatísticas do IRN, calculadora de datas.
- Relações públicas: comentários a jornalistas sobre mudanças de lei e filas do IRN (plataformas de pedidos de fontes especializadas).
- Parcerias com contabilistas, agentes imobiliários, escolas de português, genealogistas: troca de artigos, não de links pagos.
- Evitar compra de links, redes de blogs e perfis falsos: risco de penalização.

### 4.7 Ciclo de vida do conteúdo
1. Rascunho com fonte (lei) → 2. revisão da advogada nas camadas de prática → 3. publicação com data → 4. revisão trimestral → 5. revisão imediata quando a lei ou o IRN mudam → 6. arquivo ou fusão de artigos que deixam de ter procura.
- Evitar páginas finas e repetidas (por cidade, por variante de palavra).
- Mesclar páginas concorrentes entre si (canibalização) com redirecionamento.

### 4.8 Conversão sem violar a credibilidade
- Chamada para contacto em todo artigo, discreta; botão de WhatsApp com mensagem pré-preenchida («Li o artigo X e tenho a dúvida Y»).
- Formulário curto de triagem (via, país, ano de nascimento do ascendente) para economizar tempo de atendimento.
- Resposta em prazo prometido e cumprido (ex.: 1 dia útil).
- Agendamento de conversa inicial, se a Ordem permitir o formato.

### 4.9 Medição (indicadores)
| Indicador | Fonte | Frequência |
|---|---|---|
| Impressões e posição média das 5 a 10 páginas principais | Search Console | Mensal |
| Consultas novas que passam a aparecer | Search Console | Mensal |
| Cliques e CTR por pilar | Search Console | Mensal |
| Contactos recebidos por origem (artigo, WhatsApp, formulário) | GA4 e formulário | Mensal |
| Páginas citadas por assistentes de IA | Teste manual de 20 perguntas | Mensal |
| Backlinks novos e qualidade | Search Console e ferramenta gratuita | Trimestral |
| Erros de rastreio (404, redirecionamentos) | Search Console | Semanal no corte, depois mensal |

Ponto de partida (Search Console, 29/08 a 28/11/2026): 2,35 mil impressões, 23 cliques, CTR 1% e posição média 9,3.

### 4.10 Riscos
- Conteúdo sem revisão da advogada (penalização por falta de expertise e risco profissional).
- Afirmar prática como norma (já tratado com a camada «prática confirmada»).
- Duplicar páginas por palavra-chave (canibalização).
- Desatualização depois de uma mudança legal.
- Depender de uma só pessoa: a validação da Kathia é o gargalo; por isso as rondas curtas de perguntas.
- Promessas e números não comprováveis (ver 4.2).

---

## 5. Roteiro de 12 meses (ordem de trabalho)

| Mês | Foco | Entregas |
|---|---|---|
| 1 | Fundação | Migração concluída, redirecionamentos, página da advogada, política editorial, fontes, medição, Ronda 1 da Kathia |
| 2 | Pilares P0 | 12 pilares e clusters P0 de documentos e custos |
| 3 | Clusters P0 por via | Filhos, netos, bisnetos, cônjuges (P0) |
| 4 | Processo e prazos | Canais, consulados, urgência, protocolo, prazos, série mensal do IRN |
| 5 | P1 (1.ª metade) | Residência, nascidos em Portugal, recursos |
| 6 | Ferramentas | Quiz, checklist, calculadora de datas, tabela de custos |
| 7 | P1 (2.ª metade) | Pós-aprovação, dupla nacionalidade, impostos |
| 8 | Vídeo e newsletter | 12 vídeos curtos, newsletter e WhatsApp |
| 9 | P2 | Casos especiais, correção de documentos, árvore genealógica |
| 10 | Autoridade externa | Entrevistas, comentários à imprensa, parcerias |
| 11 | Revisão geral | Atualização trimestral, fusão de páginas fracas, novos P2 |
| 12 | P3 e balanço | Vias raras, glossário completo, relatório anual de resultados |

Ritmo sugerido: 6 a 10 peças por mês nos meses 2 a 9, cada uma com fonte e revisão das camadas de prática. 190 peças no ritmo máximo levam cerca de 20 meses; o roteiro de 12 meses cobre P0 e P1 e deixa P2 e P3 para depois.

---

## Fontes consultadas
- Guias de E-E-A-T e YMYL para sites de advogados: JD Supra (https://jdsupra.com/legalnews/e-e-a-t-ymyl-lawyers-understanding-9541817), Rankings.io (https://rankings.io/blog/eeat-ymyl-for-lawyers/), On The Map (https://www.onthemap.com/?p=62379), Custom.legal (https://custom.legal/?p=22283), Search Engine Land (https://searchengineland.com/?p=380569). Observação: são fontes de marketing do setor, não documentos do Google; o que dizem sobre atualizações de núcleo de 2025 e 2026 deve ser lido como relato, não como regra publicada.
- Concorrência e mercado (a título de comparação): Cidadania e Visto (https://www.cidadaniaevisto.com.br/blog/), Eurodicas (https://www.eurodicas.com.br/cidadania-portuguesa/), imprensa (Panrotas, Monitor Mercantil, Correio 24 Horas).
- Dados do próprio site: Search Console (29/08 a 28/11/2026), `docs/fontes/` (Lei Orgânica 1/2026, RERN).
