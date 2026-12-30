# Catálogo dos achados de 14/12/2026 (UX, SEO/IA e copy/compliance)

Origem: três revisões só de leitura sobre `next-app` (agentes horizontais `ux`, `seo-specialist` + `geo-agent` + `ai-visibility`, `copywriter` + compliance do setup). Nada fica de fora: cada item tem decisão (FEITO, PR 2, PR 3, KATHIA, DEPOIS DO CORTE ou NÃO MEXER).

Decisões do Luiz em 14/12/2026 que valem para tudo abaixo:
- «800+ processos acompanhados» é real (número da Kathia). Não alterar o site; só esta observação na documentação.
- Ano de inscrição (OAB 2002; OA Portugal 2017) é facto, não marca: manter.
- Suavizar promessas fortes, sem inventar norma; prazos próprios das etapas ficam com rótulo de estimativa.
- Sem prazo de resposta nem «dia útil» em lado nenhum.

## A. Copy e compliance (16 itens)

| # | Achado | Decisão |
|---|---|---|
| C1 | «800+ processos acompanhados» (app/page.tsx, page-hero.tsx, home.mdx, quem-somos.mdx) sem fonte no repositório | NÃO MEXER. Número real informado pela Kathia e confirmado pelo Luiz em 14/12/2026. Sem prova documental no repositório (observação só aqui e no REGISTO da DUVIDAS). Não voltar a levantar |
| C2 | «Experiência comprovada», «orientação segura» | FEITO: «Experiência na área»; CTA da home «conte a sua situação para uma análise individual do caso» |
| C3 | «direito automático», «já está garantido por lei» (filhos menores) | FEITO: «pode ter direito», sem «mais rápido» nem «garantido»; texto sem afirmar o momento da aquisição |
| C4 | «caminho mais rápido e com maior chance de êxito» (FAQ naturalização) | FEITO |
| C5 | «Quanto antes… garantir as condições» (FAQ filhos menores) | FEITO: «avalie com a advogada o enquadramento do caso antes de apresentar o pedido» |
| C6 | Durações próprias das etapas (7-15 dias, 1-4 meses, 30-60 dias…) sem fonte oficial | FEITO (decisão do Luiz, 14/12/2026): retiradas; as etapas ficam com «Varia conforme o caso» e só os prazos de análise do IRN (`{{prazo:…}}`) mantêm números. Nada a confirmar com a Kathia |
| C7 | «A herança que nenhum inventário divide» / «nunca perde o valor» | «herança…» NÃO MEXER (aprovado pelo Luiz no PR #231). «nunca perde o valor» FEITO (retirado) |
| C8 | CTA «Veja se tem direito» sugere veredito | FEITO: «Faça o teste de elegibilidade» (4 ficheiros) |
| C9 | «Para urgências, use o WhatsApp direto» | FEITO: «Se preferir, fale pelo WhatsApp» (sem horário nem prazo) |
| C10 | «responde pessoalmente», «analisa pessoalmente» | FEITO |
| C11 | «Você provavelmente tem direito», «A boa notícia é que esse direito existe» (netos) | FEITO: «pode ter direito»; «a lei portuguesa prevê esse caminho» |
| C12 | `unique_promise` da home com superlativo | FEITO |
| C13 | «Atuação ética e em conformidade», «orientação adequada» | FEITO: «Atuação conforme a legislação portuguesa», «Análise individual da sua situação» |
| C14 | Mistura contato/contacto | FEITO nos pontos achados (eyebrow, cabeçalho, CTA da home). Padronizado em «contato» (pt-BR) |
| C15 | «até à certidão», «A enviar…», «Saltar» | FEITO. «registo», «Conservatórias», «Atualizado» como nomes e termos oficiais de Portugal: NÃO MEXER (proposta; o Luiz confirma) |
| C16 | «Entrar em contacto» vs «Falar com a Kathia» | FEITO: uniformizado |

Não verificado pelo revisor e ainda aberto: leitura integral dos 138 artigos do blog e de /quanto-custa para promessas e superlativos (revisão completa, item a item). KATHIA: confirmar se «escritório», «OAB 2002» e o selo «OA PT» são aceites como publicidade (baixa prioridade: são factos).

## B. UX e acessibilidade (8 itens)

| # | Achado | Decisão |
|---|---|---|
| U1 | Quiz: sucesso do envio sem `role="status"`, foco perdido; erro sem WhatsApp ao lado | FEITO (PR de 14/12: UX, schema e llms.txt) |
| U2 | Contato: erros de validação sem foco no primeiro campo nem resumo | FEITO (PR de 14/12: UX, schema e llms.txt) |
| U3 | Quiz: foco vai ao painel inteiro; `<progress>` repetido; passos fixos em 5 | FEITO EM PARTE: foco no título da pergunta e rótulo «Progresso estimado do quiz». Os 5 passos fixos ficam, porque os ramos têm profundidades diferentes (progresso é só estimativa) |
| U4 | Contraste #059669 e #d97706 sobre branco abaixo de 4,5:1 | FEITO (PR de 14/12: UX, schema e llms.txt) |
| U5 | Quiz só dentro do menu «Serviços» | FEITO (PR de 14/12: UX, schema e llms.txt) |
| U6 | Menu desktop não fecha com Tab (só clique fora ou Esc) | FEITO (PR de 14/12: UX, schema e llms.txt) |
| U7 | Texto pt-PT no site pt-BR | FEITO |
| U8 | Número do WhatsApp repetido em `quiz-app.tsx` e `contact-form.tsx` | FEITO (PR de 14/12: UX, schema e llms.txt) |

## C. SEO, GEO e visibilidade em IA (10 itens)

| # | Achado | Decisão |
|---|---|---|
| S1 | Sem `sameAs` em Organization/Person | KATHIA/Luiz: só perfis reais confirmados (LinkedIn, Instagram, página da Ordem). Não inventar |
| S2 | Person e autor do BlogPosting sem `@id`; faltam `mainEntityOfPage`, `image`, `reviewedBy` | FEITO: `@id` de Person e BlogPosting, `mainEntityOfPage`, `image`. `reviewedBy` não entra: a autora e a revisora são a mesma pessoa e a propriedade não é do BlogPosting |
| S3 | `llms.txt` lista só 1 artigo; sem Lei 1/2026, taxas, prazos, netos | FEITO: 17 guias lidos do frontmatter em `app/llms.txt/route.ts` (lista de slugs no próprio ficheiro) |
| S4 | Canibalização em netos (4 artigos + a página de via) | DEPOIS DO CORTE: eleger canónico por intenção, diferenciar title/h1, 301 do que for redundante, com a Kathia |
| S5 | Dois artigos de pedido de urgência duplicados | DEPOIS DO CORTE (fundir com 301 ou separar fundamentos × como pedir) |
| S6 | Falta o artigo de topo «como pedir nacionalidade portuguesa sendo brasileiro» | CONTEÚDO NOVO: com árvore de decisão e ligação ao quiz; Kathia valida |
| S7 | Regime sefardita extinto sem artigo próprio | CONTEÚDO NOVO: só depois de ler o texto oficial; sem inferir transição |
| S8 | `answer_block`: verificar se abre com resposta direta e prova (norma, artigo, data) | REVISÃO COMPLETA item a item (138 artigos) |
| S9 | Faltam hubs «casamento com português» e «7 anos de residência» | CONTEÚDO NOVO |
| S10 | Cédula `56666p` só como texto | KATHIA: formato exato; depois `PropertyValue` |

## D. Pendentes das revisões anteriores (não esquecidos)

- M1 logo do schema: FEITO (agora `kv-logo.png`, quadrado, em vez da imagem de partilha).
- M2 deploy do corte tem de ser «production», senão o site sai noindex.
- M3 redirect do PDF de checklist: manter até a Kathia rever o PDF.
- M4 301 de artigos específicos para páginas genéricas: rever com a Kathia.
- M5 FEITO EM PARTE: os 21 títulos acima de 70 caracteres e as 13 descrições acima de 170 foram encurtados (descrições agora até 160). Ficam 32 títulos entre 66 e 70 caracteres e 13 descrições entre 161 e 170, no limite do corte do Google; só mexer se a medição pedir.
- B2 FEITO EM PARTE: os sete artigos sem ligação de entrada passaram a ter uma ligação contextual cada. Ficam por conferir os três fora de qualquer tema da biblioteca (`content/library-topics`).
- B3 FEITO: BreadcrumbList nas 8 páginas fixas; `/lei` e `/blog` com WebPage e BreadcrumbList.
- B4 FEITO EM PARTE: `lastModified` no sitemap onde o conteúdo guarda data (quanto-custa, prazos, quem-mora-no-brasil e `/blog`, com a data do artigo mais recente). Home, cidadania-portuguesa, quem-somos, documentos, contato, quiz, lei e as vias não têm `date_modified` no conteúdo e ficam sem `lastModified`, em vez de levarem data inventada.
- Regulamento da Nacionalidade (promulgado a 13/12/2026) ainda não publicado no Diário da República: reconferir arts. 18.º, 20.º-A, 24.º, 27.º, 30.º-B/C, dúvidas 130 e 131.

## E. Como destacar a atuação de advogado, sem citar a Ordem

Factos oficiais (gov.pt, «Pedir a nacionalidade portuguesa», atualizado a 21/05/2026; Portaria 344/2023):
- O advogado **não é obrigatório**: a pessoa pode pedir ao balcão ou por correio.
- O pedido **online** só pode ser submetido por advogado ou solicitador.

Por isso o site não deve dizer que advogado é obrigatório. Formulações seguras: «O pedido online de nacionalidade só pode ser submetido por advogado ou solicitador (fonte: gov.pt)»; «Acompanhamento jurídico em todas as fases»; «Procuração para a advogada, sem necessidade de reconhecimento presencial» só se confirmado (os modelos do IRN dizem que a procuração passada a advogado ou solicitador dispensa o reconhecimento; conferir o caso concreto antes de publicar).

## F. Medição de concorrentes no Google (14/12/2026)

Método: 7 buscas no Chrome do Luiz (gl=br, pt-BR, página 1; resultado personalizado, vale como tendência). Termos: «cidadania portuguesa», «para netos», «quanto custa», «quanto tempo demora», «bisneto», «por casamento», «advogado cidadania portuguesa» e «viannalegal».

| # | Achado | Decisão |
|---|---|---|
| G1 | A Cidadania e Visto domina as buscas por via, custo e prazo (blog atualizado, quadros de prazos, anúncios pagos na mesma busca). A Cidadania Já aparece na busca genérica e na de marca, mas não nas buscas por netos, bisnetos e casamento | Informação. Guiar o conteúdo novo (S6, S9) pelos temas em que a Cidadania e Visto ganha: prazos, custos, bisnetos |
| G2 | No mapa de «advogado cidadania portuguesa» aparecem três escritórios do Porto com nota 5,0 e 23 a 96 avaliações. A Kathia não aparece | PRIORIDADE: ficha do Google Business com avaliações reais. Depende da Kathia e do Luiz (verificação da ficha, pedido de avaliações a clientes que concordem) |
| G3 | A ViannaLegal só aparece na busca pelo nome. Nas buscas genéricas não aparece na primeira página, o que é esperado enquanto a produção serve o site antigo | Remedir 2 a 4 semanas depois do corte |
| G4 | O site antigo mostra «Mais de 800 casos» na home e no Quem Somos, e «1.200+ casos» na página de casamento | Só vale se o corte demorar: alinhar para o número validado. O site novo já usa o validado |
| G5 | Resultados de IA do Google citam a Cidadania e Visto e a Você Português como fontes | Reforça S2 e S3 (feitos) e S8 (resposta direta no início dos artigos) |
- «contacto» para «contato» (pt-BR): 187 ocorrências em 86 ficheiros, fora de URLs, `route_path` e das listas «Fontes». FEITO.
