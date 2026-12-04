# Projeto executivo — Portal jurídico Kathia Vianna
Versão inicial 2026-12-01. Escopo exclusivo: next-app/. Vite publicado intocável. Marca profissional Kathia Vianna — Advogada, monograma KV remodelado conforme opção 3 aprovada; domínio ViannaLegal.com.br. Prioridade máxima: tráfego orgânico qualificado, captação, conversão, SEO, GEO, AEO e recomendações por IA, sem prometer posicionamento.
## Governança
Este documento complementa, não substitui, o Projeto-Mestre e documentação existente. Reconciliar inventários antes de excluir ou fundir conteúdo. IDs permanentes; estados PENDENTE, EM EXECUÇÃO, BLOQUEADO, CONCLUÍDO. Para concluir, registrar evidência, arquivos, testes, commit/PR, data e responsável. Não apagar histórico. Não alterar produção, DNS ou indexação pública de preview sem aprovação. Merges de desenvolvimento autorizados desde que validados e sem impacto no site público. Revisão jurídica por Kathia antes de publicação. Sem promessas de resultados, urgência artificial ou avaliações inventadas. Alterações de desenvolvimento autorizadas; aprovação visual e publicação são gates separados.
## Quadro executivo atual · 01/12/2026

**Responsável pela coordenação e atualização deste quadro:** Codex. Kathia valida a matéria jurídica e Luiz decide a data de lançamento. A prioridade ativa é ampliar o conteúdo e testar a versão de desenvolvimento. O lançamento está adiado por decisão do titular. Este quadro substitui, para efeitos de acompanhamento, os estados históricos abaixo.

| ID | Estado | Feito e evidência | Falta |
|---|---|---|---|
| A01 | EM EXECUÇÃO | Rotas e componentes principais do Next inventariados | Consolidar o mapa técnico e de reaproveitamento |
| A02 | EM EXECUÇÃO | Amostras de HTML e renderização testadas | Baseline reproduzível de desempenho, acessibilidade, SEO e conversão |
| A03 | EM EXECUÇÃO | Metas dos 12 pilares e matriz Vite → Next registadas | Conciliar o inventário com as 190 peças por intenção |
| B01 | EM EXECUÇÃO | KV aprovado, cabeçalho, capa e favicon integrados | Assinatura vertical e verificação de contraste |
| B02 | EM EXECUÇÃO | Componentes do guia, biblioteca, artigos e serviços reutilizados | Estender às restantes páginas e consolidar padrões |
| B03 | CONCLUÍDO | Guia com 18 tópicos e índice de 22 destinos, validado em duas larguras no PR #71 | Acompanhamento visual de regressões em F02 |
| B04 | CONCLUÍDO | 49 artigos agrupados em cinco temas, com pesquisa, filtros partilháveis e leituras relacionadas. HTML sem JavaScript verificado | Classificação dos novos artigos acompanha C04 |
| B05 | EM EXECUÇÃO | Preview com home, menu responsivo e KV | Refinar primeira dobra, percurso por situação e hierarquia de contactos |
| B06 | EM EXECUÇÃO | Artigos relacionados e sete serviços com atalhos internos, testados em duas larguras | Aprofundar serviços e uniformizar autoria, fontes e ligações contextuais |
| B07 | EM EXECUÇÃO | Quiz, custos, contacto e perfil existem no Next | Remodelar páginas e verificar funcionamento integral e 404 |
| C01 | EM EXECUÇÃO | Mapa de intenções dos primeiros capítulos e distinção guia/hub | Aplicar aos pilares e a cada redirecionamento |
| C02 | EM EXECUÇÃO | 83 URLs Vite verificadas: 38 preservadas, 44 com redirecionamento e uma com destino pendente. Guia longo separado dos artigos incorporados | Reconciliar a 84.ª URL informada e verificar equivalência editorial dos destinos |
| C03 | CONCLUÍDO | Guia integrado nos PRs #71 e #73, com revisão jurídica e respostas da ronda 3 registadas. 4.999 palavras antes das fontes pela contagem de 01/12 | Futuras atualizações legislativas passam por C05 |
| C04 | EM EXECUÇÃO | Catálogo de 50 peças e metas dos pilares estabelecidas | Ampliar pilares, artigos, glossário, legislação e FAQ conforme o Projeto-Mestre |
| C05 | EM EXECUÇÃO | Revisão do guia e ronda 3 registadas em DUVIDAS.md | Uniformizar datas, autoria, revisão, fontes e rotina de atualização |
| D01 | EM EXECUÇÃO | Canonicals, sitemap, instruções de rastreio e noindex de preview implementados | Medir respostas HTTP e validar sitemap, robots, redirects e 404 em ambiente equivalente à produção |
| D02 | EM EXECUÇÃO | Breadcrumbs, links internos e temas ligados às páginas de artigos | Auditar as páginas-alvo por intenção à medida que o acervo cresce |
| D03 | EM EXECUÇÃO | Dados estruturados nos artigos e serviços | Validar consistência com conteúdo visível e cobertura do restante portal |
| D04 | EM EXECUÇÃO | Respostas diretas, fontes e revisão do guia | Aplicar critérios aos pilares e artigos a expandir |
| D05 | EM EXECUÇÃO | llms.txt e regras de rastreio existentes | Benchmark de descoberta e citações com evidências |
| D06 | PENDENTE | — | Inventariar perfis, menções e referências externas |
| E01 | EM EXECUÇÃO | Ligações ao quiz, contacto e WhatsApp implementadas | Testar percurso completo e eventos, sem enviar um lead real |
| E02 | EM EXECUÇÃO | Quiz e formulário existentes | Conferir fluxos, dados mínimos e mensagens de erro |
| E03 | EM EXECUÇÃO | CSP corrigida no #74 e consentimento prévio ao GA4 integrado no #75 | Validar deploy, revogação do consentimento, eventos e texto de privacidade com Kathia. Os checks do merge #75 devolveram limite de builds do Vercel |
| E04 | PENDENTE | — | Estabelecer linha de base e plano de otimização |
| F01 | EM EXECUÇÃO | Inspeções em desktop e telemóvel em páginas representativas | Métricas de desempenho e auditoria de acessibilidade |
| F02 | EM EXECUÇÃO | Testes locais de navegação do guia e ensaios de consentimento documentados | Regressão no commit mais recente, retirada de consentimento e verificação global de links e schema |
| F03 | EM EXECUÇÃO | PR #71 visualmente validado e integrado | Conferir o preview do commit com consentimento quando o Vercel voltar a aceitar builds |
| F04 | EM EXECUÇÃO | Mapa inicial de migração registado | Validar destinos, 404, sitemap, robots, GA4 e rollback. Corte bloqueado até aprovação expressa |
| F05 | PENDENTE | — | Monitorização após publicação autorizada |

### Controlo editorial · acervo e perguntas

| ID | Entrega | Estado verificável |
|---|---|---|
| C04.01 | [Catálogo de 190 peças com metas individuais](planejamento/CATALOGO-EDITORIAL-PROJETO-MESTRE.md) | 190 metas importadas. Conciliação peça a peça com o Vite e o Next em execução. |
| C04.02 | Mercado prioritário | Fase 1 Brasil. Conteúdo específico de outros países ou nacionalidades na fase 2, incluindo os guias de país da lista alternativa. |
| C04.03 | [Inventário de perguntas do público](planejamento/INVENTARIO-PERGUNTAS-PUBLICO.md) | 406 formulações recuperadas na extração inicial. Deduplicação por intenção, cobertura e destino pendentes. |
| C04.04 | [Conciliação do acervo existente](planejamento/CONCILIACAO-ACERVO-VITE-NEXT-MESTRE.md) | 50 artigos Next e quatro páginas medidos, com 48 correspondências propostas no catálogo. O guia A1 está concluído; os demais dependem de validação de cobertura. As metas são orientadoras e diferenças pequenas são aceitáveis quando a intenção está coberta. |

B04 certifica a biblioteca como funcionalidade. C03 certifica o guia, com 4.999 palavras antes das fontes face à meta de 5.000. As 50 peças existentes no Next são um inventário de conteúdo, com estado editorial individual ainda em conciliação. C04 permanece em execução.

### Paridade editorial e reputação · 02/12/2026

**C04.05 · Inventário concorrente.** [559 URLs únicas anunciadas em quatro sitemaps](planejamento/INVENTARIO-CIDADANIA-E-VISTO.csv): 474 artigos, 51 serviços, 31 páginas gerais e três páginas individuais de depoimentos. A coluna de estado fica em aberto até ao cotejo individual. URLs do sitemap contam como inventário, sem deduzir indexação, tráfego ou validação jurídica. Fontes: robots.txt e sitemaps geral, de blog, de serviços e de depoimentos do Cidadania e Visto, consultados em 02/12/2026.

**C04.06 · Paridade por pergunta.** Ligar cada pergunta concorrente ao Projeto-Mestre, às 406 formulações recuperadas e às páginas Vite e Next. Cada linha deve ficar com intenção, pergunta, URL concorrente, URL de destino, fase, cobertura e evidência da lacuna. Aproveitar o acervo e agrupar intenções equivalentes na mesma página. Marcar cobertura plena após leitura do texto e verificação das fontes. Páginas de serviço correspondem a ofertas efetivamente prestadas. Prioridade Brasil–Portugal; conteúdos específicos de outros mercados na fase 2.

| ID | Área do concorrente | Base ViannaLegal e próximo trabalho |
|---|---|---|
| C04.A6 | Certidões, requisitos por via, erros, apostila e tradução, checklist | Artigo e PDF existentes. Fechar alinhamento do PDF e validar perguntas por via, tipos de certidão e percurso cartório–apostila–protocolo. |
| C04.A7 | Calculadora por estado com vigência e fontes | Calculadora no pilar de custos e referências estaduais de MG e RJ. Ampliar a base de emolumentos com rubrica oficial e vigência verificadas por UF. |
| C04.A8 | Fila por serviço e via, histórico, filtros e exportação | Preservar dados validados e expandir o pilar a partir da fonte única do PR #80. Publicar metodologia, mês de referência, encaminhamento e histórico conforme quadros autorizados. Distinguir fila, prazo observado e conclusão. |
| C04.06 | Descendência, cônjuges, residência e situações menos frequentes | Cruzar filhos e netos maiores/menores, filho de naturalizado, adoção, nascidos em Portugal, reaquisição, convolação e urgência com o guia, serviços e inventário de dúvidas. |
| C04.06 | Genealogia, registo civil e transcrições | Cruzar busca Brasil/Portugal, assentos, pesquisa avançada, retificações, registos tardios e restauração, filiação, homologação de decisões e atos relativos a casamento, óbito e divórcio. |
| C04.06 | Vistos, residência, AIMA e vida em Portugal | Inventariar as perguntas relevantes ao público brasileiro. Classificar profundidade e prioridade após o núcleo de nacionalidade; informar sobre serviços conforme escopo profissional real. |
| E02 | Testes públicos, orçamento por serviço e área do cliente | Melhorar o quiz existente com próximos passos por resposta; validar o percurso do formulário. Verificar a integração possível com o Vianna Gestão sem expor dados internos. |
| D06 | Avaliações, imprensa, parcerias, newsletter e autoria | Inventariar sinais próprios verificáveis. Documentar cédulas, prática Brasil–Portugal e experiência sustentada por registos; desenvolver autoria e revisão, política editorial e metodologia pública. |

**D06 · Reputação independente.** Preparar como primeiro ativo citável um boletim de filas com metodologia, data e gráficos reutilizáveis; acompanhar por notas técnicas em português e pelo histórico de correções. Mapear imprensa Brasil–Portugal, entidades relevantes e perfis profissionais oficiais. Medir menções editoriais, ligações obtidas e origem dos contactos. Avaliações devem corresponder a experiências genuínas, sem incentivos ou seleção de respostas positivas, e qualquer processo de solicitação, exposição de testemunhos ou apresentação de resultados deve passar por verificação das regras da advocacia aplicáveis e do segredo profissional. Referências: Estatuto da Ordem dos Advogados, art. 94.º; Provimento OAB 205/2021; política de conteúdo do Google Maps.

**C04.06 · Lote 1 concluído como diagnóstico.** [17 artigos cruzados com 23 grupos de perguntas](planejamento/COTEJO-CONCORRENTE-LOTE-01.md), com destino e critérios de conclusão para documentos, custos e prazos. As 17 entradas foram identificadas no inventário. Seguem pendentes a implementação das melhorias, a validação de dados estaduais e o cotejo dos demais artigos. Próximo lote: genealogia, assentos e divergências de registo.

**C04.06 · Lote 2 concluído como diagnóstico.** [23 artigos em 12 grupos de perguntas](planejamento/COTEJO-CONCORRENTE-LOTE-02.md) sobre genealogia, assentos e divergências de registo. Total acumulado: 40 artigos dos 474 artigos inventariados; 434 a cruzar pela contagem de URLs de blog do inventário inicial, que inclui pelo menos uma categoria. Próximo lote: descendência, filhos e netos, incluindo menores e filiação. Redação e verificação das fontes permanecem em execução.

**C04.06 · Lote 3 concluído como diagnóstico.** [14 artigos em 12 grupos de perguntas](planejamento/COTEJO-CONCORRENTE-LOTE-03.md) sobre descendência, filhos, netos, menores e adoção. Total acumulado: 54 das 474 entradas do sitemap do blog. As lacunas prioritárias são cronologia da aquisição do progenitor, representação do menor e efeitos da adoção. Próximo lote: casamento, união de facto, transcrição e reconhecimento de atos estrangeiros.

**C04.06 · Lote 4 concluído como diagnóstico.** [13 artigos em 10 grupos de perguntas](planejamento/COTEJO-CONCORRENTE-LOTE-04.md) sobre casamento, união de facto, transcrição e reconhecimento de atos estrangeiros. Total acumulado: 67 das 474 entradas do sitemap do blog. Próximo lote: residência, naturalização, regime transitório e pedidos pendentes. Redação e validação jurídica do lote em aberto.

**C04.06 · Lote 5 concluído como diagnóstico.** [Sete artigos em nove grupos de perguntas](planejamento/COTEJO-CONCORRENTE-LOTE-05.md) sobre residência, naturalização, regime transitório e pedidos pendentes. Total acumulado: 74 das 474 entradas do sitemap do blog. Próximo lote: exigências, processos parados, urgência, indeferimentos e recursos. Redação e validação jurídica em aberto.

**C04.06 · Lote 6 concluído como diagnóstico.** [Seis artigos em nove grupos de perguntas](planejamento/COTEJO-CONCORRENTE-LOTE-06.md) sobre exigências, processos parados, urgência, indeferimentos e recursos. Total acumulado: 80 das 474 entradas do sitemap do blog. Próximo lote: atos depois da aprovação, Cartão de Cidadão, passaporte e direitos. Redação e validação jurídica em aberto.

**C04.06 · Lote 7 concluído como diagnóstico.** [Oito artigos em oito grupos de perguntas](planejamento/COTEJO-CONCORRENTE-LOTE-07.md) sobre pós-aprovação, Cartão de Cidadão, passaporte e direitos. Total acumulado: 88 das 474 entradas do sitemap do blog. Próximo lote: consulados, canais de apresentação e atendimento no Brasil. Redação e validação jurídica em aberto.

**C04.06 · Extração e lote 8.** [Análise do CSV e cotejo de quatro artigos](planejamento/COTEJO-CONCORRENTE-LOTE-08.md). O job extraiu 475 URLs de blog com sucesso: 466 artigos identificados e nove categorias. O inventário inclui agora a entrada de avô falecido e marca as categorias. Acumulado: 92 dos 466 artigos mapeados; 374 por cruzar. Fontes candidatas, redação e validação jurídica em aberto. Próximo bloco: classificar as entradas restantes por intenção e prioridade.

**C04.06 · Retoma da redação.** A [matriz de execução](planejamento/MATRIZ-EXECUCAO-C04-06.md) liga os grupos já levantados às rotas Vite, destinos Next, códigos e metas do Projeto-Mestre. Usar a matriz ao redigir; atualizar a cobertura por peça e só investigar novamente quando faltar evidência ou surgir uma pergunta nova. A fila de ambiguidades e o cotejo fino continuam em aberto.

**C04.06 · Fecho temático.** [180 destinos registados no inventário](planejamento/COTEJO-FECHO-TEMATICO-180.md). Seis entradas alimentam A5, C9/H8/H21/H22, M10 ou A8. A integração do PR #99 completa a fila de leituras individuais. A partir da matriz de execução, a prioridade é redigir e validar as perguntas relevantes com fonte primária.

**C04.06 · Consolidação do levantamento concorrente.** O histórico da main confirma a integração dos PRs #81 a #98 e #100. O [fecho das leituras individuais](planejamento/COTEJO-CONCORRENTE-AMBIGUIDADES-FINAL.md) recupera as 64 decisões do PR #99, cuja base era a branch do #97. O [inventário consolidado](planejamento/INVENTARIO-CIDADANIA-E-VISTO.csv) contém 466 artigos encaminhados: 103 por grupos, 59 por intenção dominante, 124 pela fila ambígua e 180 por tema. A [matriz de execução](planejamento/MATRIZ-EXECUCAO-C04-06.md) é o ponto de retoma da redação, com referências ao Vite, ao Next e ao Projeto-Mestre. A redação e a verificação de fontes continuam por peça.

### Continuidade ativa · pilares P0 e inventário

As metas são as do Projeto-Mestre. A contagem inicial abaixo usa o corpo MDX antes de Fontes e exclui frontmatter, URLs e marcadores de dados. A ordem é editorial e as páginas finais são avaliadas contra a intenção de pesquisa, as fontes e a profundidade.

| ID de execução | Entrega | Base atual | Meta | Próxima ação |
|---|---|---:|---:|---|
| C04.A6 | Documentos por via | 4.773 palavras no PR #76, seguidas de revisão de estilo | 4.500 orientadoras | Artigo integrado no #76. Revisão cruzada com o PDF #68, passagem regulamentar e estilo documentados abaixo. Harmonização do PDF pendente |
| C04.A7 | Custos da nacionalidade | 3.629 palavras, a partir de 265 | 3.500 orientadoras | Cotejo e validação em computador e telemóvel feitos. Ampliar as referências estaduais da calculadora. |
| C04.A8 | Prazos, fila e acompanhamento | 623 | 3.500 | Expandir o pilar de prazos, com dados datados. O artigo de consulta do processo mantém a função operativa |
| C04.A9 | Lei anotada | 2.134 | 5.000 | Rever cobertura por artigo, verificar fontes e distinguir da notícia sobre o que mudou na lei |
| C02.01 | Equivalência dos 44 redirecionamentos | Destinos existentes no código | 44 verificações | Verificar em paralelo com os pilares, pela pergunta respondida em cada URL antiga |

Ao fechar um lote, atualizar o estado pelo mesmo ID, registar commit ou PR, evidência e pendência. A matriz integral deve guardar, por peça, a origem Vite/Next/Projeto-Mestre, URL principal, intenção, meta individual e decisão de reaproveitamento.

## Backlog inicial · histórico de planeamento
Os estados deste levantamento inicial foram sucedidos pelo quadro executivo acima.
| ID | Entrega | Aceitação |
|---|---|---|
| A01 | Inventário Next.js, rotas, componentes, documentação e branches | Mapa real, conflitos e reaproveitamento documentados |
| A02 | Baseline SEO, HTML, desempenho, acessibilidade e conversão | Métricas e evidências reproduzíveis |
| A03 | Reconciliar Projeto-Mestre, inventários Vite/Next e backlog existente | Matriz de cobertura sem perda de conhecimento |
| B01 | Tokens visuais e novo KV aprovado | Identidade profissional consistente, contraste AA |
| B02 | Componentes editoriais compartilhados | Server components por padrão; responsivos |
| B03 | Guia piloto com capa, 18 capítulos, índice lateral e navegação contextual | Desktop/mobile, teclado, âncoras, HTML completo; conteúdo demonstrativo identificado |
| B04 | Biblioteca temática e pesquisa | Descoberta por assunto e intenção, sem páginas órfãs |
| B05 | Home e navegação global | Marca KV evidente, acesso a serviços, biblioteca e ferramentas |
| B06 | Artigo especializado e páginas de serviço | Autoria, fontes, atualização, CTA contextual |
| B07 | Ferramentas, custos, contato, institucional e 404 | Coerência visual e funcional |
| C01 | Mapa de intenções e clusters Brasil/Portugal | Consultas, páginas-alvo, intenção, lacunas e canibalização |
| C02 | Inventário e recuperação dos textos antigos e novos | Contagem de palavras por conteúdo, origem, decisão e destino |
| C03 | Guia central de 18 capítulos | Cobertura completa, sem meta artificial de tamanho |
| C04 | Artigos especializados, glossário, legislação, FAQs | Cobertura do Projeto-Mestre, fontes primárias e revisão jurídica |
| C05 | Fluxo editorial e atualização legislativa | Autor/revisor reais, datas, fontes, histórico |
| D01 | SEO técnico | HTML sem JS, canonicals, sitemap, robots, redirects, metadados, status HTTP |
| D02 | SEO on-page e links internos | H1, títulos, intenção, breadcrumbs e links rastreáveis |
| D03 | Dados estruturados | Schema válido e fiel ao conteúdo visível; Person, WebSite, Article, BreadcrumbList quando aplicável |
| D04 | GEO/AEO | Respostas diretas, entidades consistentes, fontes oficiais, conteúdo citável e acessível |
| D05 | Descoberta por IA | Auditar políticas de crawlers, acesso público, referências externas legítimas; sem garantia de recomendação |
| D06 | Autoridade externa | Perfis profissionais coerentes, menções e links legítimos, sem spam |
| E01 | Jornada de conversão | CTA contextual, formulários e WhatsApp testados, sem padrões manipulativos |
| E02 | Qualificação de leads | Quiz e formulários com minimização de dados e consentimento quando necessário |
| E03 | Mensuração | Eventos de conversão, atribuição, Search Console, analytics e CRM quando disponíveis; privacidade |
| E04 | Otimização contínua | Taxas de conversão e qualidade de leads, testes com hipóteses |
| F01 | Performance e acessibilidade | CWV alvo LCP <=2,5s, INP <=200ms, CLS <=0,1 no p75 quando houver dados reais; WCAG 2.2 AA como alvo |
| F02 | Testes | Build, lint, tipos, links, schema, Playwright desktop/mobile, HTML sem JS |
| F03 | Preview e aprovação | Comparativo visual e checklist; preview noindex |
| F04 | Migração | Mapa de URLs, redirects, rollback, aprovação explícita |
| F05 | Pós-publicação | Monitorar indexação, erros, tráfego, leads e citações/recomendações em IA com amostra documentada |
## Ordem
A01-A03; B01-B03 (aprovação piloto); B04-B07; C01-C05 em paralelo com D/E conforme dependências; F01-F03 continuamente; F04 somente após autorização; F05 após lançamento. SEO/GEO/AEO e conversão são critérios transversais desde o primeiro componente, não etapas tardias.
## Registro
2026-12-01: escopo, marca e direção visual aprovados pelo titular do projeto. Auditoria visual Vite disponível em docs/auditoria-visual/ (PR #69); não representa o Next.js. Nenhuma implementação Next.js comprovada por este documento ainda.

### Retoma 2026-12-01
- A01 EM EXECUÇÃO: árvore Next inspecionada; Next 15.5.29, SSG blog, parser marked/gray-matter, fontes locais, KV PNG/WebP, sitemap, llms.txt, GA4, quiz e formulário existentes. Cabeçalho ainda textual ViannaLegal. STATUS desatualizado na tabela inicial; regras jurídicas e DUVIDAS preservadas.
- A03 EM EXECUÇÃO: LISTA-FINAL-PAGINAS prevê 50 páginas e metas anteriores; reconciliar com Projeto-Mestre ampliado sem apagar conteúdo. Regra anterior de não angariação nos artigos prevalece até validação ética; CTAs informativos no piloto.
- B03 EM EXECUÇÃO: componente server-rendered editorial-guide.tsx (55a0a8d), CSS responsivo (9446ec6), ativação na URL existente (d6e1adb). Mantém MDX, metadata e schema. Índice corresponde aos oito H2 existentes, não aos 18 capítulos futuros. Sem áudio fictício. Build, Playwright, contraste, acessibilidade e preview ainda não executados; não marcar concluído.
- Próximo: validar build e preview, completar A01/A03, integrar novo KV após vetorização e validação, testar âncoras e layout mobile. Nenhum ficheiro Vite alterado. Merges de desenvolvimento autorizados após validação e confirmação de isolamento da produção.

### Decisão de identidade visual
- B01 EM EXECUÇÃO: titular aprovou opção 3 do novo logótipo: monograma KV serifado verde profundo, faixa dourada curva, nome KATHIA VIANNA e ADVOGADA. Esta decisão substitui a preservação obrigatória do desenho anterior, mantendo nome profissional e domínio.
- B01.01 CONCLUÍDO: escolha da direção visual pelo titular.
- B01.02 PENDENTE: vetor fiel ao desenho aprovado, versões horizontal, vertical, monocromática e favicon; verificar legibilidade em tamanhos reduzidos.
- B01.03 PENDENTE: integração no cabeçalho, rodapé, metadados visuais e ícones Next.js; testar responsividade, contraste e desempenho. Não alterar Vite publicado.
- A imagem conceptual ainda não foi incorporada ao repositório; não confundir aprovação visual com entrega dos assets finais.

### Bloco de implementação — identidade e biblioteca
- Projeto-Mestre recuperado: ViannaLegal_Projeto_Mestre_Reconstrucao_Ampliado.docx (30/11/2026). Preservar 190 títulos planejados, metas individuais, 12 clusters, ferramentas e anexo integral; reconciliar lista alternativa de 196 peças sem eliminar temas. Benchmark inicial de ~50 perguntas e repetição trimestral. Matriz integral ainda pendente.
- B01.02 EM EXECUÇÃO: SVG provisório desenhado em código, inspirado na opção 3, não uma vetorização fiel certificada (a543ca9). B01.03 EM EXECUÇÃO: lockup horizontal no header (40d1182, 05a63f2), identificação no footer (db98f3e), monograma na home (39b44f3). Favicon e variantes finais pendentes.
- B04 EM EXECUÇÃO: biblioteca na URL /blog, destaque do guia e cartões de todos os demais artigos, HTML estático (6301071, fa14e63). Clusters, filtros e pesquisa pendentes.
- B05 EM EXECUÇÃO: navegação e ligações home-guia-biblioteca (39b44f3, dbdf8fe). Não alterados textos jurídicos. Home contém números de experiência/processos que contradizem STATUS; manter pendência de verificação documental/deontológica antes de produção.
- F02 BLOQUEADO para execução local neste ambiente: alterações via API GitHub, sem build/preview comprovado. PR #70 aberto; verificar CI e Vercel antes de merge. Nenhuma alteração Vite ou publicação.

### Autonomia de execução — 2026-12-01
Titular autoriza commits, PRs e merges necessários ao desenvolvimento integral do Next.js. Antes de merge, verificar CI, conflitos, build e configuração de deploy para assegurar que main não publica alterações no site ativo. Substituição do Vite publicado somente após validação integral e aprovação de lançamento. Não solicitar aprovação por tarefa técnica rotineira.

### Bloco editorial — artigos e acessibilidade
- B06 EM EXECUÇÃO: modelo de artigos com breadcrumbs visíveis, hierarquia editorial, links internos e aviso informativo (dfa650f). Páginas de serviço ainda pendentes.
- B03: corrigido destino não confirmado para biblioteca e adicionado aviso informativo (68c4b64).
- F01 EM EXECUÇÃO: foco visível, preferência de movimento reduzido, menu móvel com scroll e tipografia (356b076). Testes ainda pendentes.
- F02/F03: GitHub combined status do commit 356b076 retornou dois projetos Vercel pendentes (viannalegal-site e viannalegal-site-ht7m); nenhum workflow PR retornado. Não assumir build aprovado ou isolamento de produção. Merge retido até confirmação de ambos e configuração de deploy.

### Validação do portal de desenvolvimento — 2026-12-01 · Codex · PR #70

| ID | Estado | Evidência e continuidade |
|---|---|---|
| A03 | EM EXECUÇÃO | Projeto-Mestre ampliado de 30/11 recuperado. A sua arquitetura por intenção e a preservação das metas editoriais orientam a evolução. Conciliação dos 190 títulos e das rotas Vite/Next em aberto. |
| B01.02 / B01.03 | EM EXECUÇÃO | Cloud Browser confirmou o KV provisório na home e no cabeçalho do preview. A capa exibia o KV dentro de um retângulo branco. O SVG inverso em marfim e dourado foi aplicado diretamente ao fundo verde da home e inspecionado no build local. O cabeçalho móvel mantém o KV sobre fundo claro. Validar o desenho final e o favicon contra a referência aprovada. |
| B03 / C03 | EM EXECUÇÃO | O guia do Vercel mostrou oito âncoras e palavras partidas na tabela do capítulo 2. A folha de estilos do guia preserva palavras inteiras e permite rolar a tabela em ecrãs estreitos. As oito âncoras resolveram para destinos únicos em desktop e móvel. Os 18 capítulos do Projeto-Mestre e a comparação com o desenho aprovado continuam pendentes. |
| B04 | EM EXECUÇÃO | A biblioteca do Vercel exibia o guia em destaque e cartões sem pesquisa. A branch acrescenta pesquisa por título e descrição, tolerante a acentos, contador acessível e estado vazio. Playwright confirmou filtragem, ausência de resultados e reposição dos 49 artigos. Os links permanecem no HTML inicial. Curadoria por tema e intenção pendente. |
| B05–B07 | EM EXECUÇÃO | Cloud Browser abriu as oito rotas internas do cabeçalho. Playwright inspecionou a home, perfil, hub de cidadania, serviço de netos, custos, documentos, biblioteca, guia, artigo de certidões, prazos, quiz, contacto e privacidade em desktop e móvel. Serviços e ferramentas ainda usam a apresentação anterior do Next. O envio real de leads ficou fora deste ensaio. |
| F02 | EM EXECUÇÃO | Build Next gerou 73 páginas e concluiu a checagem de tipos. O repositório Next carece de ESLint instalado. Playwright verificou 13 rotas em cada largura, com um H1 por página e sem transbordamento horizontal global. O ensaio sem JavaScript confirmou os 49 cartões e o corpo do guia. |
| F03 | EM EXECUÇÃO | Cloud Browser comparou a home no domínio público, a home e a biblioteca Next e o guia no endereço direto informado pelo titular. O build local com VERCEL_ENV=preview devolveu X-Robots-Tag: noindex. Os dois checks Vercel do commit 38fbc8a estavam aprovados. A configuração efetiva dos projetos e o estado de merge ainda precisam ser confirmados antes de integrar em main. |

Preview inspecionado: https://viannalegal-site-ht7m-5rdccnive-souza-vianna.vercel.app/blog/como-tirar-cidadania-portuguesa#capitulo-2

### Referência aprovada da marca — 2026-12-01 · PR #70

- B01.01 CONCLUÍDO: titular identificou a opção 3 em `image(1).webp` (referência `libfile_64d0f82277a88191baf8a5825efc4ce4`). A assinatura original tem K serifado verde escuro, V dourado, curva dourada sob as letras e o nome KATHIA VIANNA sobre ADVOGADA com filetes.
- B01.02 / B01.03 EM EXECUÇÃO: monograma redesenhado a partir da referência para cabeçalho e capa. Na capa verde, o K passa a marfim e o V e a curva preservam o dourado. A assinatura tipográfica completa e o favicon ainda requerem conferência com a referência.
- Apresentar futuras opções de design numeradas para permitir aprovação por número.

### Navegação das vias e favicon — 2026-12-01 · PR #70

- B01.03 EM EXECUÇÃO: favicon SVG com o monograma da opção 3 em marfim e dourado, ligado aos metadados e ao manifesto Next. A assinatura vertical completa ainda requer implementação e conferência.
- B06 / D02 / E01 EM EXECUÇÃO: as sete páginas de serviço têm navegação por secção, breadcrumb alinhado aos dados estruturados e saída contextual para o quiz e o guia. URLs, canonicals, textos, fontes e FAQs preservados. O envio de contacto e os eventos de conversão ficam para validação própria.
- F02 / F03 EM EXECUÇÃO: build Next concluído. Playwright validou os sete serviços a 1440 px e a 390 px, incluindo um H1 por rota, ausência de transbordamento global, destinos únicos dos quatro atalhos, clique em Documentos, ligação ao quiz, favicon e noindex. Capturas locais inspecionadas em ambos os formatos. ESLint ainda indisponível neste Next.js.

### Curadoria temática da biblioteca — 2026-12-01 · PR #70

- B04 / D02 EM EXECUÇÃO: 49 artigos agrupados em cinco temas visíveis, com filtro combinável com a pesquisa. O guia mantém destaque próprio. Os 49 cartões e ligações continuam no HTML inicial e as URLs foram preservadas. A classificação dos artigos existentes em `next-app/content/library-topics.ts` é editorial e admite novos artigos no catálogo mesmo antes da sua classificação.
- F02: build e Playwright em computador e telemóvel. Cinco temas testados com 5, 9, 10, 8 e 17 artigos, respetivamente. A combinação de «certidoes» com Documentos e genealogia devolveu seis artigos. A verificação sem JavaScript confirmou os 49 cartões.

### Ligações internas entre artigos — 2026-12-01 · PR #70

- B06 / D02: cada um dos 49 artigos do catálogo indica até três leituras do mesmo tema. A ordem prioriza artigos já citados no corpo, quando existem. O tema aparece no cabeçalho, o nome da biblioteca coincide com o breadcrumb estruturado e o guia aponta diretamente para Prazos e acompanhamento.
- F02: build e Playwright. Confirmados 49 artigos com HTTP 200 e três sugestões únicas do mesmo tema, sem autorreferência e sem JavaScript. Capturas e cliques verificados em computador e telemóvel. URLs, canonicals e corpos dos artigos preservados.

### Navegação por tema entre artigos e biblioteca — 2026-12-01 · PR #70

- B04 / B06 / D02: o nome do tema e o atalho no fim do artigo abrem a biblioteca no filtro correspondente. O tema fica no endereço para partilha e recarga. O URL canónico permanece /blog e os 49 cartões continuam disponíveis sem JavaScript.
- F02: build e Playwright em computador e telemóvel. Verificados clique no artigo, recarga, mudança e limpeza do tema, tolerância a parâmetro desconhecido e catálogo sem JavaScript. Capturas do destino inspecionadas.


### Matriz de expansão do guia principal — 2026-12-01 · PR #70

A03 / C02 / C03 — proposta editorial de 18 capítulos para a URL existente `/blog/como-tirar-cidadania-portuguesa`. A sequência abaixo traduz as intenções do Projeto-Mestre em capítulos e indica onde reaproveitar material do Next. Os textos de destino conservam a sua função de aprofundamento. A proposta não redefine a lista de 190 peças, as suas metas individuais ou os URLs do catálogo.

| Capítulo | Intenção do leitor | Secção do guia atual | Material existente e trabalho necessário |
|---|---|---|---|
| 01. Entender a lei em vigor | Saber qual regime pode aplicar-se | §1 | Usar o [artigo sobre a alteração legislativa](/blog/lei-organica-1-2026-nacionalidade-portuguesa-o-que-mudou) e a [regulamentação](/blog/regulamentacao-da-lei-da-nacionalidade-1-2026). Explicitar a data de verificação. |
| 02. Pedidos pendentes e transição | Identificar datas e comprovativos relevantes | §1 | Resumir [pedidos pendentes](/blog/pedidos-pendentes-a-19-de-maio-de-2026-o-que-se-aplica) e ligar à [prova do protocolo](/blog/como-provar-o-protocolo-antes-de-19-de-maio-de-2026). Separar redação legal e interpretação. |
| 03. Escolher a via e entender os conceitos | Comparar percursos de nacionalidade | §2 | Preservar a tabela e a ligação ao [quiz](/quiz-elegibilidade). Usar [atribuição e aquisição](/blog/diferenca-entre-atribuicao-e-aquisicao-de-cidadania-portuguesa) para definir os conceitos. |
| 04. Filhos de portugueses | Distinguir situações de maiores e menores | §2 | Aproveitar o [artigo de filiação](/blog/cidadania-portuguesa-para-filhos-de-portugueses-o-que-a-lei-exige) e o conteúdo sobre inscrição e transcrição de nascimento. |
| 05. Netos de portugueses | Identificar requisitos e provas a conferir | §§2 e 6 | Usar o [artigo sobre netos](/blog/cidadania-portuguesa-para-netos-o-que-a-lei-exige) e o [artigo sobre vínculo](/blog/vinculo-efetivo-como-comprovar). Confrontar as formulações com a página de serviço antes de ampliar. |
| 06. Bisnetos e cadeia familiar | Distinguir sequência familiar e via legal própria | §2 | Partir da [página de bisnetos](/cidadania-portuguesa/bisnetos). Manter a pendência jurídica sobre as vias identificada no projeto. |
| 07. Casamento e união de facto | Entender diferenças documentais e de reconhecimento | §2 | Reaproveitar [casamento e união de facto](/blog/cidadania-portuguesa-por-casamento-ou-uniao-de-facto). Indicar a transcrição quando aplicável. |
| 08. Naturalização por residência | Saber que datas e elementos da residência verificar | §2 | Partir do [artigo de residência](/blog/naturalizacao-por-residencia-nacionalidade-portuguesa-o-que-a-lei-exige). Tratar as situações transitórias no capítulo 02. |
| 09. Nascimento e outras situações familiares | Encontrar orientação para exceções | §2 | Agrupar as ligações atuais sobre nascimento em Portugal, adoção, ascendentes falecidos, perda da nacionalidade e Macau ou Goa. |
| 10. Árvore familiar e certidões | Localizar o registo português e demonstrar a cadeia | §3 | Usar [erros na árvore](/blog/erros-comuns-na-arvore-genealogica-para-cidadania-portuguesa), [certidões portuguesas](/blog/como-buscar-certidoes-portuguesas-portugal) e documentos perdidos. |
| 11. Preparar e corrigir documentos | Montar a lista por via e tratar divergências | §3 | Reaproveitar a [lista documental](/blog/documentos-cidadania-portuguesa-lista-completa). Encaminhar para correções, tradução, antecedentes criminais e documentos digitais. |
| 12. Apresentar o pedido | Identificar etapas e canais aplicáveis | §3 | Usar a [comparação Brasil/Portugal](/blog/pedir-cidadania-no-brasil-ou-em-portugal-vantagens-e-desvantagens) e a [página Brasil](/cidadania-portuguesa/quem-mora-no-brasil). Validar os canais antes de expandir. |
| 13. Custos e orçamento | Distinguir taxas de outras despesas | §5 | Remeter para [Quanto custa](/quanto-custa), preservando a fonte de cada taxa e a distinção de honorários e despesas. |
| 14. Prazos e acompanhamento | Saber onde acompanhar e como interpretar a fila | §§3 e 4 | Centralizar dados no [painel de prazos](/prazos-e-acompanhamento) e usar [Como acompanhar](/blog/como-acompanhar-processo-cidadania-portuguesa) para as instruções. |
| 15. Exigências, atrasos e indeferimento | Identificar o próximo passo conforme o estado do pedido | §§4 e 6 | Reunir as ligações para processo parado, entrevista, urgência e [indeferimentos e recursos](/blog/por-que-processos-de-cidadania-portuguesa-sao-indeferidos-e-como-recorrer). A cobertura de exigências precisa de levantamento próprio. |
| 16. Depois da aprovação | Identificar os primeiros passos e documentos portugueses | §3 | Usar [Depois da aprovação](/blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa). Manter passaporte e efeitos da dupla nacionalidade como leituras de aprofundamento. |
| 17. Perguntas frequentes | Obter respostas curtas e localizáveis | §7 | Rever as cinco perguntas atuais e ligar cada uma ao capítulo que dá contexto. Manter a marcação estruturada alinhada com as respostas visíveis. |
| 18. Fontes e atualização | Conferir o que fundamenta cada capítulo | §8 | Preservar Diário da República e Portal da Justiça. Acrescentar fontes primárias por assunto durante a revisão jurídica, com data de verificação. |

**Conciliação de inventários.** A lista do repositório, de 29/11, planeia 50 páginas e relata 83 textos Vite no momento do levantamento. O catálogo Next verificado nesta branch tem 49 artigos mais o guia em destaque. Os 190 títulos do Projeto-Mestre constituem o plano editorial ampliado. Os números têm recortes diferentes e serão conciliados por intenção e URL. A lista de 29/11 indica a retirada de «Perguntas finais», mas a peça ainda consta no catálogo Next. Rever o seu destino antes de propor qualquer fusão ou redirecionamento.

**Critério de implementação.** Preservar os oito destinos históricos `#capitulo-1` a `#capitulo-8` durante a migração do índice. Para a primeira expansão, preparar os capítulos 01–03 a partir dos textos existentes e validar a separação de intenções com os artigos de lei e de transição. O texto jurídico expandido e o layout final continuam pendentes de validação.


### Metas editoriais dos 12 pilares — 2026-12-01

C01 / C02 / C03 — primeira passagem da matriz editorial após integração do PR #70. Fonte: Projeto-Mestre ampliado de 30/11, anexo do blueprint, secção 2.A, pp. 16–17. As metas são individuais e correspondem ao corpo editorial. O guia central tem meta de 5.000 palavras para o conjunto de 18 capítulos. Medir a extensão atual antes da reescrita e registar a diferença. Decidir destinos por intenção antes de abrir novas URLs.

| Posição no Projeto-Mestre | Pilar | Meta de palavras | Prioridade | Aproveitamento inicial |
|---|---|---:|---|---|
| A1 | Todas as vias e como escolher a sua | 5.000 | P0 | Expandir o guia atual em /blog/como-tirar-cidadania-portuguesa. |
| A2 | Nacionalidade por descendência | 4.500 | P0 | Conciliar hub, serviços de filhos/netos/bisnetos e artigos. Destino próprio por definir. |
| A3 | Casamento e união de facto | 4.000 | P0 | Conciliar artigo e serviço de cônjuges por intenção. |
| A4 | Naturalização por residência | 4.000 | P1 | Conciliar artigo e serviço de residência por intenção. |
| A5 | Nascidos em Portugal, filhos de estrangeiros | 3.000 | P1 | Avaliar aprofundamento do artigo atual sobre filhos nascidos em Portugal. |
| A6 | Documentos por via | 4.500 | P0 | Conciliar a lista editorial ao serviço de busca e pesquisa genealógica, com intenções distintas. |
| A7 | Custos da nacionalidade | 3.500 | P0 | Expandir /quanto-custa com fontes por tipo de custo. |
| A8 | Prazos, fila e acompanhamento | 3.500 | P0 | Expandir /prazos-e-acompanhamento e manter o artigo operativo sobre consulta do pedido. |
| A9 | Lei da Nacionalidade anotada | 5.000 | P0 | Avaliar expansão da lei anotada já existente na biblioteca. |
| A10 | Nacionalidade para quem mora no Brasil | 3.500 | P0 | Aprofundar /cidadania-portuguesa/quem-mora-no-brasil. |
| A11 | Pedido recusado ou parado | 3.000 | P1 | Conciliar os artigos de processo parado e indeferimento/recurso. |
| A12 | Depois da aprovação | 3.000 | P1 | Aprofundar o artigo geral e preservar a intenção própria do artigo de passaporte. |

Os restantes títulos do anexo mantêm as metas originais. A matriz integral com URLs Vite e Next, extensão atual e decisão editorial continua em execução.


### Inventário de URLs editoriais Vite → Next

C02 / F04 — verificação estática no repositório, após o merge do PR #70. O sitemap Vite e os metadados do blog têm os mesmos **83 slugs**. A contagem informada de 84 fica por reconciliar com o site publicado, Search Console ou outro inventário. O guia já integra os 83. O Next tem 50 ficheiros de artigos, 38 com URL presente no inventário Vite e 12 com URL ausente desse inventário.

- **38 URLs preservadas**, **44 com redirecionamento permanente** para 16 destinos existentes no código e **1 sem destino**. O código de configuração Next usa `permanent: true`, que corresponde a 308. A cobertura editorial de uma URL redirecionada ainda precisa de análise por intenção.
- **Bisnetos, via 1 vs. via 2:** o destino permanece sujeito à revisão jurídica já registada em `next.config.js`. Tratar antes da migração pública.
- **Guia principal:** linha de base de **708 palavras** no corpo antes da secção de fontes, contando títulos e texto das ligações, sem frontmatter, URLs ou marcadores de dados. Meta do Projeto-Mestre: **5.000 palavras** para os 18 capítulos.
- Evidências: `public/sitemap.xml`, `src/data/allBlogPostsMeta.ts`, `next-app/content/blog/`, `next-app/next.config.js`, `next-app/app/sitemap.ts` e `next-app/content/vias-data.ts`. Esta passagem não mede respostas HTTP no preview nem confirma indexação.

| URL Vite | Estado no Next | Destino configurado |
|---|---|---|
| `/blog/como-tirar-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/veto-tribunal-constitucional-dezembro-2025` | Redirecionada | `/cidadania-portuguesa` |
| `/blog/guia-completo-cidadania-portuguesa-2025` | Redirecionada | `/blog/como-tirar-cidadania-portuguesa` |
| `/blog/vinculo-efetivo-como-comprovar` | Preservada | Mesma URL |
| `/blog/backlog-irn-prazos-reais-2025` | Redirecionada | `/prazos-e-acompanhamento` |
| `/blog/dupla-cidadania-brasil-portugal-vantagens` | Preservada | Mesma URL |
| `/blog/documentos-cidadania-portuguesa-lista-completa` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-por-casamento-guia-completo` | Redirecionada | `/cidadania-portuguesa/conjuges` |
| `/blog/cidadania-portuguesa-por-residencia-passo-a-passo` | Redirecionada | `/cidadania-portuguesa/residencia` |
| `/blog/como-buscar-certidoes-portuguesas-portugal` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-netos-guia-definitivo-2025` | Redirecionada | `/cidadania-portuguesa/netos` |
| `/blog/como-acompanhar-processo-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/bisnetos-via1-vs-via2-cidadania-portuguesa` | Sem destino | Por definir |
| `/blog/protocolo-antes-lei-1-2026-o-que-muda` | Redirecionada | `/cidadania-portuguesa` |
| `/blog/700-mil-processos-irn-o-que-significa-para-voce` | Redirecionada | `/prazos-e-acompanhamento` |
| `/blog/filhos-nascidos-em-portugal-nova-lei-2026` | Preservada | Mesma URL |
| `/blog/nacionalidade-portuguesa-para-netos-guia-completo-2026` | Redirecionada | `/cidadania-portuguesa/netos` |
| `/blog/nacionalidade-portuguesa-para-filhos-guia-completo-2026` | Redirecionada | `/cidadania-portuguesa/filhos-menores` |
| `/blog/nacionalidade-portuguesa-por-casamento-uniao-facto-2026` | Redirecionada | `/cidadania-portuguesa/conjuges` |
| `/blog/quanto-custa-nacionalidade-portuguesa-2026` | Redirecionada | `/quanto-custa` |
| `/blog/passaporte-portugues-como-solicitar-apos-aprovacao-da-cidadania` | Preservada | Mesma URL |
| `/blog/naturalizacao-por-residencia-em-portugal-requisitos-atualizados-2026` | Redirecionada | `/cidadania-portuguesa/residencia` |
| `/blog/como-escolher-um-advogado-especialista-em-cidadania-portuguesa` | Redirecionada | `/blog/como-escolher-um-advogado-de-cidadania-portuguesa` |
| `/blog/quanto-custa-o-processo-de-cidadania-portuguesa-para-netos` | Redirecionada | `/quanto-custa` |
| `/blog/cidadania-portuguesa-para-conjuges-3-ou-6-anos-de-casamento` | Redirecionada | `/cidadania-portuguesa/conjuges` |
| `/blog/checklist-completa-de-documentos-para-netos-de-portugueses` | Redirecionada | `/documentos` |
| `/blog/cidadania-portuguesa-para-brasileiros-que-moram-no-brasil-em-2026` | Redirecionada | `/cidadania-portuguesa/quem-mora-no-brasil` |
| `/blog/prazo-de-validade-dos-documentos-na-cidadania-portuguesa` | Redirecionada | `/documentos` |
| `/blog/cidadania-portuguesa-para-menores-de-idade-o-que-os-pais-precisam-saber` | Redirecionada | `/cidadania-portuguesa/filhos-menores` |
| `/blog/como-obter-a-certidao-de-antecedentes-criminais-para-portugal` | Preservada | Mesma URL |
| `/blog/beneficios-de-ter-passaporte-portugues-em-2026` | Redirecionada | `/blog/dupla-cidadania-brasil-portugal-vantagens` |
| `/blog/como-corrigir-erros-em-certidoes-para-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-e-direito-de-votar-na-europa` | Redirecionada | `/blog/dupla-cidadania-brasil-portugal-vantagens` |
| `/blog/cidadania-portuguesa-para-filhos-de-pais-separados` | Preservada | Mesma URL |
| `/blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/diferenca-entre-atribuicao-e-aquisicao-de-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-quem-tem-avo-que-perdeu-a-nacionalidade` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-brasileiros-em-sao-paulo` | Redirecionada | `/cidadania-portuguesa/quem-mora-no-brasil` |
| `/blog/cidadania-portuguesa-para-brasileiros-no-rio-de-janeiro` | Redirecionada | `/cidadania-portuguesa/quem-mora-no-brasil` |
| `/blog/cidadania-portuguesa-para-brasileiros-no-sul-do-brasil` | Redirecionada | `/cidadania-portuguesa/quem-mora-no-brasil` |
| `/blog/cidadania-portuguesa-para-quem-mora-em-portugal` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-adotados-por-portugueses` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-e-heranca-o-que-os-descendentes-precisam-saber` | Preservada | Mesma URL |
| `/blog/filho-vs-neto-diferencas-no-processo-de-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/pedir-cidadania-no-brasil-ou-em-portugal-vantagens-e-desvantagens` | Preservada | Mesma URL |
| `/blog/traducao-juramentada-de-documentos-para-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-casais-em-uniao-de-facto-uniao-estavel` | Redirecionada | `/cidadania-portuguesa/conjuges` |
| `/blog/como-acompanhar-o-andamento-do-processo-de-cidadania-portuguesa` | Redirecionada | `/blog/como-acompanhar-processo-cidadania-portuguesa` |
| `/blog/cidadania-portuguesa-e-servico-militar-obrigatorio` | Preservada | Mesma URL |
| `/blog/como-acelerar-o-processo-de-cidadania-portuguesa` | Redirecionada | `/blog/cidadania-portuguesa-para-quem-tem-processo-parado-ha-anos` |
| `/blog/cidadania-portuguesa-para-cidadaos-da-cplp` | Preservada | Mesma URL |
| `/blog/atualizacao-de-dados-no-processo-de-cidadania-ja-iniciado` | Redirecionada | `/blog/como-acompanhar-processo-cidadania-portuguesa` |
| `/blog/atualizacoes-da-lei-da-nacionalidade-portuguesa-em-2026` | Redirecionada | `/cidadania-portuguesa` |
| `/blog/cidadania-portuguesa-para-quem-tem-antepassados-de-macau-ou-goa` | Preservada | Mesma URL |
| `/blog/como-usar-o-portal-eportugal-no-processo-de-cidadania` | Redirecionada | `/blog/como-buscar-certidoes-portuguesas-portugal` |
| `/blog/cidadania-portuguesa-para-descendentes-de-emigrantes` | Redirecionada | `/blog/como-buscar-certidoes-portuguesas-portugal` |
| `/blog/checklist-final-antes-de-entregar-o-processo-de-cidadania-portuguesa` | Redirecionada | `/documentos` |
| `/blog/cidadania-portuguesa-para-quem-tem-pai-falecido` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-quem-tem-documentos-perdidos` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-filhos-nascidos-fora-do-casamento` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-e-nome-portugues-como-alterar-apos-a-aprovacao` | Redirecionada | `/blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa` |
| `/blog/cidadania-portuguesa-para-brasileiros-no-nordeste` | Redirecionada | `/cidadania-portuguesa/quem-mora-no-brasil` |
| `/blog/guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026` | Redirecionada | `/blog/como-tirar-cidadania-portuguesa` |
| `/blog/cidadania-portuguesa-e-acesso-a-universidade-na-europa` | Redirecionada | `/blog/dupla-cidadania-brasil-portugal-vantagens` |
| `/blog/erros-comuns-na-arvore-genealogica-para-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-brasileiros-com-dupla-nacionalidade-nao-portuguesa` | Preservada | Mesma URL |
| `/blog/tempo-medio-de-aprovacao-por-tipo-de-processo-em-2026` | Redirecionada | `/prazos-e-acompanhamento` |
| `/blog/cidadania-portuguesa-para-brasileiros-em-belo-horizonte-e-minas-gerais` | Redirecionada | `/cidadania-portuguesa/quem-mora-no-brasil` |
| `/blog/cidadania-portuguesa-para-brasileiros-em-curitiba-e-parana` | Redirecionada | `/cidadania-portuguesa/quem-mora-no-brasil` |
| `/blog/consulado-de-portugal-no-brasil-onde-fica-e-para-que-serve` | Preservada | Mesma URL |
| `/blog/por-que-processos-de-cidadania-portuguesa-sao-indeferidos-e-como-recorrer` | Preservada | Mesma URL |
| `/blog/documentos-digitais-vs-fisicos-no-processo-de-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-mitos-e-verdades` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-brasileiros-em-brasilia-e-centro-oeste` | Redirecionada | `/cidadania-portuguesa/quem-mora-no-brasil` |
| `/blog/cidadania-portuguesa-e-aquisicao-de-imoveis-em-portugal` | Preservada | Mesma URL |
| `/blog/beneficios-fiscais-para-novos-cidadaos-portugueses` | Preservada | Mesma URL |
| `/blog/como-preparar-a-entrevista-no-irn-para-cidadania-portuguesa` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-o-que-acontece-se-eu-viver-entre-brasil-e-portugal` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-para-descendentes-de-emigrantes-que-voltaram-a-portugal` | Redirecionada | `/blog/como-buscar-certidoes-portuguesas-portugal` |
| `/blog/cidadania-portuguesa-e-acesso-a-beneficios-sociais-na-europa` | Redirecionada | `/blog/dupla-cidadania-brasil-portugal-vantagens` |
| `/blog/como-manter-a-cidadania-portuguesa-ativa-apos-a-aprovacao` | Redirecionada | `/blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa` |
| `/blog/cidadania-portuguesa-para-quem-tem-processo-parado-ha-anos` | Preservada | Mesma URL |
| `/blog/cidadania-portuguesa-perguntas-finais-antes-de-comecar` | Preservada | Mesma URL |


### Recuperação do guia longo e orçamento dos capítulos

C02 / C03 — cruzamento entre Vite publicado, Next em desenvolvimento e Projeto-Mestre. Na revisão de `src/data/artigoPilar.ts`, o texto integral exportado tem **cerca de 55.431 palavras** pela contagem de termos com letras ou números, preservando o texto dos links e removendo URLs. O Vite carrega a exportação inteira via `loadArtigoPilar`. Dentro da exportação, há um núcleo de guia com **cerca de 4.352 palavras** nas linhas 4–539 e uma sequência de **82 entradas com slug**, com metadados e corpos de artigos incorporados. Os 82 slugs coincidem com o inventário dos 83 artigos Vite quando se exclui o próprio guia. Isto distingue volume renderizado e corpus editorial de material exclusivo. A contagem da exportação inclui metadados dos blocos incorporados e é aproximada.

A referência factual de partida é o Next, com revisão das fontes primárias nos pontos sensíveis. Do Vite interessa recuperar perguntas, checklists e estrutura de explicação. A lista incorporada permite identificar o material já publicado noutra URL antes de o repetir no guia. O Projeto-Mestre define a profundidade, a arquitetura e o orçamento de palavras. As quantidades abaixo são uma distribuição de trabalho, ajustável dentro da meta de **5.000 palavras**.

| Capítulo da matriz | Material Vite a extrair (linhas de artigoPilar.ts) | Palavras propostas |
|---|---|---:|
| 01 | 96–112 | 260 |
| 02 | 513–528; artigos de transição no acervo incorporado | 240 |
| 03 | 16–47 e 113–153 | 330 |
| 04 | 113–153; artigos de filiação | 300 |
| 05 | 113–153; artigos de netos e vínculo | 340 |
| 06 | 113–153; artigo Via 1/Via 2, sujeito a revisão | 270 |
| 07 | 113–153 e 257–281; artigos de casamento | 310 |
| 08 | 113–153; artigos de residência | 300 |
| 09 | 257–281 e 508–528 | 270 |
| 10 | 154–209 e 282–306; artigos de genealogia | 280 |
| 11 | 210–235 e 419–452 | 330 |
| 12 | 154–209 e 453–494; artigos consulares | 270 |
| 13 | 236–256; artigos de custos | 240 |
| 14 | 348–363 e 453–494 | 250 |
| 15 | 282–306 e 348–363; artigo de indeferimentos | 300 |
| 16 | 307–347; artigos de passaporte e pós-aprovação | 250 |
| 17 | 364–418 | 260 |
| 18 | Fontes intercaladas no acervo e identificação editorial do guia | 200 |
| **Total** | | **5.000** |

**Destino do material excedente.** O glossário (linhas 63–95) alimenta o glossário do portal. A tabela de erros (48–62) e o checklist (419–452) alimentam o pilar documental e a ferramenta de checklist. As perguntas de âmbito específico alimentam os respetivos artigos. Os dossiês apresentados como aprovados, os números antigos de prazos ou custos e as passagens sobre o portal de acompanhamento exigem conferência antes de eventual reaproveitamento. O bloco incorporado de bisnetos permanece sujeito à revisão jurídica registada na matriz de URLs.

**Primeiro lote de redação.** Capítulos 01–03, com 830 palavras de referência. Conferir regime em vigor, transição e definições antes de redigir. Reaproveitar a resposta rápida e a comparação de vias. Preservar as ligações do Next para legislação, pedidos pendentes, atribuição/aquisição e quiz. Os textos jurídicos novos e a migração de âncoras ficam para implementação e validação.


### Separação de intenções do primeiro lote do guia

C01 / C03 / D02 — comparação das promessas editoriais declaradas no frontmatter. As consultas são hipóteses para orientar a redação. A concorrência por impressões e cliques deverá ser confirmada com dados de pesquisa quando disponíveis.

| Consulta representativa | Página principal | Tratamento no guia |
|---|---|---|
| Como tirar a cidadania portuguesa? | `/blog/como-tirar-cidadania-portuguesa` | Explicar o percurso completo, da escolha da via aos passos depois da aprovação. |
| Quais serviços e vias o escritório atende? | `/cidadania-portuguesa` | Ligar ao hub para o catálogo de serviços e a comparação operacional. |
| O que mudou na Lei da Nacionalidade? | `/blog/lei-organica-1-2026-nacionalidade-portuguesa-o-que-mudou` | Cap. 01 dá o contexto e encaminha para a comparação por artigo. |
| A regulamentação da Lei da Nacionalidade já foi publicada? | `/blog/regulamentacao-da-lei-da-nacionalidade-1-2026` | Cap. 01 liga à página que acompanha o estado da publicação, com data de verificação. |
| Que lei se aplica ao meu pedido pendente? | `/blog/pedidos-pendentes-a-19-de-maio-de-2026-o-que-se-aplica` | Cap. 02 ajuda a reconhecer uma questão de transição e remete para a análise do regime. |
| Como provar quando o pedido foi apresentado? | `/blog/como-provar-o-protocolo-antes-de-19-de-maio-de-2026` | Cap. 02 encaminha para o artigo que explica os comprovativos. |
| Qual a diferença entre atribuição e aquisição? | `/blog/diferenca-entre-atribuicao-e-aquisicao-de-cidadania-portuguesa` | Cap. 03 define os termos no contexto da escolha da via e remete para a explicação completa. |

O guia e o hub têm a sobreposição estrutural mais forte: ambos comparam vias. No guia, a comparação deve orientar pela situação do leitor. No hub, deve orientar para a página de serviço e para a comparação operacional de prazos e taxas. Para as 44 URLs antigas redirecionadas, usar o mesmo critério: verificar se o destino responde à consulta original antes de consolidar texto ou criar uma nova página. Preservar URLs distintas quando resolvem perguntas distintas, mesmo que partilhem termos.

Referência metodológica: brief SEO do `network-agents-setup` (intenção primária, promessa única e riscos de sobreposição). Aplicado diretamente aos ficheiros do portal; o runner não foi executado.

### Primeiro lote redigido no guia central

C03 / D02 — commit `5797eee`: redação inicial sobre a lei em vigor, os procedimentos pendentes e a escolha da via, com 830 palavras nessa parte, contadas com títulos e texto das ligações. A disposição transitória foi conferida no Diário da República. Preservadas as oito secções H2 e todas as ligações preexistentes. Pedidos pendentes entra como subtítulo provisório dentro da secção legal para preservar a numeração histórica das âncoras. Estado: texto em desenvolvimento, pendente de revisão jurídica, build e validação visual. A meta do guia completo permanece em 5.000 palavras.

### Segundo lote redigido no guia central

C03 / D02 — commit `61e8172`: 812 palavras sobre filhos, netos e bisnetos. Os três subtítulos entram na secção de escolha da via, preservando a sequência dos oito H2 existentes. O texto orienta a recolha dos factos e a leitura da cadeia familiar. Os requisitos detalhados continuam nos destinos especializados. Conferidos os arts. 1.º, 2.º e 6.º, n.º 8, no Diário da República. A naturalização de terceiro grau e a eventual sequência de pedidos das gerações intermédias são tratadas separadamente. A URL antiga Via 1/Via 2 continua com decisão pendente. Estado: texto em desenvolvimento, pendente de revisão jurídica, build e inspeção visual. A meta total do guia permanece em 5.000 palavras.

### Terceiro lote redigido no guia central

C03 / D02 — commit `505cc07`: 783 palavras sobre casamento e união de facto, naturalização por residência e situações familiares especiais. Mantidos os oito H2 históricos, com novos subtítulos no capítulo de escolha da via. Conferidos os arts. 1.º, 3.º, 5.º e 6.º no Diário da República. O guia orienta a recolha de dados, as cronologias e a escolha da leitura seguinte. Os artigos especializados conservam a análise detalhada. Estado: texto em desenvolvimento, pendente de revisão jurídica, build e inspeção visual. Meta total: 5.000 palavras. Próximo lote: árvore familiar, documentação e apresentação do pedido.

### Quarto lote redigido no guia central

C03 / D02 — commit `8c28e8e`: acrescentadas 679 palavras sobre árvore familiar e certidões, preparação e correção de documentos e apresentação do pedido. Mantidos os oito H2 históricos e a lista do passo a passo; novos subtítulos aprofundam as decisões antes da entrega e conduzem aos artigos especializados. A fonte do Portal da Justiça foi acrescentada para os canais de apresentação. O orçamento do lote inclui o material reaproveitado na lista original e será aferido na edição integral das 5.000 palavras. Estado: texto em desenvolvimento, pendente de revisão jurídica, build e inspeção visual. Próximo bloco: custos, prazos, acompanhamento e incidentes.

### Quinto lote redigido no guia central

C03 / D02 — commit `16d57ff`: acrescentadas 692 palavras sobre orçamento, acompanhamento e incidentes. Preservados os oito H2 históricos e os marcadores da fonte única de prazos. Custos e prazos detalhados ficam nas páginas próprias. A consulta online e as suas exceções foram conferidas no Portal da Justiça. Os textos sobre incidentes orientam a leitura da notificação e a preservação de comprovativos, sem publicar prazos processuais genéricos. Estado: texto em desenvolvimento, pendente de revisão jurídica, build e inspeção visual. Próximo bloco: pós-aprovação, FAQ e fontes, seguido da edição integral e da conferência da meta de 5.000 palavras.

### Redação inicial concluída no guia central

C03 / D02 — commit `b90e7d9`: acrescentada orientação sobre registo português, primeiros documentos e continuidade da análise familiar, mais quatro perguntas frequentes e instruções para leitura das fontes. Os 18 tópicos previstos têm redação inicial. A estrutura mantém oito secções H2 e subtítulos internos nesta fase para preservar os oito atalhos históricos. Contagem provisória: 4.803 palavras antes de Fontes e mais 110 palavras de texto explicativo nessa secção, sem contar a lista de referências e o frontmatter. Meta editorial: 5.000 palavras. Na edição integral, rever repetições, coerência das respostas, distribuição das palavras e ligação aos artigos próprios. Fonte gov.pt sobre o primeiro Cartão de Cidadão acrescentada. Estado: texto em desenvolvimento, pendente de revisão jurídica, build, validação do índice e inspeção visual.

### Índice em dois níveis e revisão de repetições

B03 / C03 / D02 — o guia passa a ligar as oito secções históricas e os 14 subtítulos no índice em desktop e telemóvel. As âncoras `capitulo-1` a `capitulo-8` foram preservadas. Removidas a abertura redundante e duas remissões repetidas na secção de incidentes. Corpo antes das fontes: 4772 palavras; mantidas as 110 palavras de orientação na secção Fontes. Meta editorial: 5.000 palavras. Verificação estrutural: 22 destinos únicos. Validação visual e revisão jurídica pendentes.

### Inspeção visual do guia — 2026-12-01 · PR #71

Ambiente: build local do ramo `editorial/guia-e-pilares` (commit 3dcb351), servido em localhost e testado com Playwright em Chrome, desktop 1440×900 e telemóvel 390×844 (o preview do Vercel não é acessível a partir do ambiente de teste; os dois builds do Vercel estavam em Ready). Fontes e imagens carregadas, sem scroll horizontal em nenhuma das resoluções.

Resultado: 22/22 links do índice validados em desktop e telemóvel, clicando em cada link e aguardando o fim do scroll suave. Os oito atalhos antigos (`#capitulo-1` a `#capitulo-8`) existem e chegam ao título correto. O título fica visível abaixo do cabeçalho em todos os casos (folga de 45–46 px em desktop e 41–42 px em telemóvel; cabeçalho de 67 px e 71 px). O índice abre no telemóvel (`Índice do guia`) e lista os 22 destinos; em desktop o índice lateral e os recursos relacionados aparecem nas colunas esperadas.

Fora do escopo deste PR, registado para o corte do domínio: a Content-Security-Policy atual em `next-app/next.config.js` bloqueia o script do Google Tag Manager (`script-src` sem `googletagmanager.com`), e aparece erro de consola em todas as páginas. A medição GA4 não funcionaria em produção sem ajustar a política. Revisão jurídica do texto do guia continua pendente.

### Merge do PR #71 — 2026-12-01

Inspeção visual aprovada (ver secção anterior), PR retirado de rascunho, dois builds do Vercel em Ready e `mergeable_state` limpo. PR #71 integrado na `main` por merge commit. O corte do domínio e a substituição do site Vite publicado continuam dependentes de aprovação separada.

### C04.A6 · Primeira revisão do pilar documental

Commit `531e3e8`. Revisão inicial de 445 para 1.025 palavras antes de Fontes. Abertura direta, tabela por situação, orientações de conferência para brasileiros e ligação contextual à pesquisa genealógica. A FAQ visível é a origem das respostas estruturadas. A seção de fontes aponta para instruções por via; a passagem sobre certificados criminais remete ao artigo próprio e à retificação oficial. Mantidos a URL e o âmbito informativo. Build local e Playwright em computador e telemóvel: dois quadros, um H1, leitura sem JavaScript, sem transbordamento global e ligação de serviço validada. Capturas revistas. Aprofundamento até à cobertura do pilar, com meta orientadora de 4.500 palavras, e revisão jurídica da nova versão continuam em execução.

### C04.A6 · Pilar documental pronto para revisão jurídica

PR #76, commit `c2c51a6`. Redação concluída com 4.061 palavras antes das fontes. A versão inclui árvore documental por via, documentos por ato, emissão no Brasil e em Portugal, apostila e tradução, validade e formatos, divergências, checklist e sete perguntas frequentes. A meta de 4.500 é orientadora; a versão atual cobre o escopo do pilar. O texto preserva a URL e liga à página comercial de genealogia onde a busca do assento é o próximo passo. Compilação local gerou 73 páginas estáticas; Playwright confirmou leitura sem JavaScript, dois quadros, ausência de transbordamento global e ligação de serviço em desktop e telemóvel. Capturas revistas. A nova versão aguarda revisão jurídica da Kathia.

### Estado consolidado · 02/12/2026

- **C04.A6:** PR #76 integrado em `c735583`. Contagem atual: **4.773 palavras** antes de Fontes. Os pontos validados pela Kathia estão registados em DUVIDAS.md. A orientação de três meses é atribuída ao IRN e a recomendação sobre versão digitada é descrita como prática. A página sobre validade documental tem MDX e URL próprios no Next. A comparação linha a linha com o PDF #68 e a conferência da passagem regulamentar foram efetuadas na revisão subsequente (ver abaixo). O build local de 74 páginas foi reportado na sessão de revisão.
- **C04 / C05:** continuar a redação e acumular dúvidas por tema em DUVIDAS.md para **uma única ronda final**, em formulário com resposta livre em cada pergunta, antes do corte. Não encaminhar rondas parcelares. Nas páginas sobre urgência, correção de nome, genealogia e fiscalidade, dar prioridade à confirmação das fontes e isolar ou retirar afirmações que permaneçam sem apoio. Os 37 itens em aberto e os 28 atribuídos à Kathia são a contagem comunicada na retoma, sujeita à reconciliação do registo.
- **E03 / F02 / F03:** PRs #74 e #75 integrados. Os dois checks do Vercel no merge #76 indicam limite de builds. Continuam pendentes a validação do texto de privacidade, o teste de retirada de consentimento e a confirmação de dados em GA4 após publicação autorizada.
- **F04:** lançamento adiado. Preparar o roteiro de migração e manter a autorização expressa do titular como condição para o corte do domínio. Links do Diário da República ainda por verificar: variante consolidada da Lei 37/81 e DL 308-A/75. Ensaio externo pré-lançamento permanece como recomendação registada.


### C04.A6 · Conferência do artigo com o checklist · 02/12/2026

Comparação dos cinco blocos do PDF do PR #68 com o artigo do PR #76. As duas cópias do PDF tinham o mesmo SHA-256 na revisão.

| Bloco do PDF | Resultado e ação |
|---|---|
| 1. Documentos de base | Formato da certidão, identificação após os 14 anos, documento recente e legível e tradução estão alinhados. Na próxima revisão do PDF, atribuir os três meses da certidão criminal à orientação do IRN confirmada pela Kathia, explicitar que a procuração só entra se houver representação e usar «dos 12 aos 60 anos incompletos» para a validade de dez anos da CIN. |
| 2. Filhos | Ambos partem do assento do progenitor. Acrescentar ao PDF a possibilidade de indicar a conservatória, o ano e o número quando as instruções permitem dispensar a certidão. Esclarecer que a certidão de casamento dos pais entra conforme o caso. |
| 3. Netos | Cadeia documental e ligação efetiva alinhadas. O artigo detalha a remissão para o art. 6.º e a presunção de língua; o PDF permanece uma lista de partida. Acrescentar a ressalva sobre a identificação do assento português, quando admitida. |
| 4. Casamento e união de facto | A decisão judicial, a transcrição quando aplicável e os documentos principais estão cobertos. Acrescentar ao PDF o tratamento da decisão brasileira confirmada em Portugal, já tratado no artigo e validado na terceira ronda. |
| 5. Erros frequentes | Ambos tratam de divergências, apostila e validade. Qualificar no PDF o alerta sobre procuração conforme o ato e a representação. Preservar a data de 19/05/2026 e a ressalva sobre pedidos pendentes. |

A consulta ao Diário da República de 02/12/2026 confirmou a previsão de adaptação do Regulamento no art. 4.º da Lei Orgânica n.º 1/2026. A publicação da alteração não foi localizada na consulta. O artigo regista a data da verificação e aponta para a página dedicada; repetir a consulta antes do corte. A revisão editorial reduziu «confira» e «confirme» de 39 para 25 ocorrências no artigo. A harmonização do ficheiro descarregável do Next fica como seguimento de C04.A6, antes de fechar a revisão editorial do pilar.

### C04.A7 · Pilar de custos ampliado · 02/12/2026

A página `/quanto-custa` passou de 265 para 2.002 palavras antes das fontes. Distingue emolumentos, despesas documentais e honorários, com quatro cenários para o público brasileiro e seis perguntas frequentes. A página de documentos continua a detalhar a preparação documental. A FAQ visível alimenta o JSON-LD. Build de preview local e Playwright em computador e telemóvel confirmaram leitura sem JavaScript, um H1, ausência de transbordamento horizontal, duas tabelas, seis perguntas sem duplicação e ligação para `/documentos`. Capturas inspecionadas. Ficam pendentes a revisão jurídica final e a decisão editorial sobre aprofundamento até à meta orientadora.

### C04.A8 · Fonte única dos prazos · 02/12/2026

A tabela existente foi validada pelo Luiz. Os valores de união de facto e de transcrição do casamento permanecem como estão em `next-app/content/prazos-data.ts`. Nos artigos e FAQs, usar `{{prazo:chave}}`; para a reprodução da tabela, usar `{{prazos:tabela}}`. O quiz, as páginas de via e o llms.txt usam a mesma fonte. A conferência substituiu valores repetidos da transcrição do casamento e somas fixas no quiz e separou as chaves de casamento e união de facto. Prazos de validade documental e requisitos legais seguem as fontes próprias. Após uma atualização da tabela, gerar novamente o Next para que as páginas estáticas reflitam os valores novos.

### C04.06 · Triagem inicial das 374 URLs restantes

Os slugs do [inventário](planejamento/INVENTARIO-CIDADANIA-E-VISTO.csv) permitiram classificar 374 URLs provisoriamente. Foram identificadas 59 do núcleo de nacionalidade e registo civil, 138 de vistos e residência, 40 de fiscalidade e atividade económica, 30 de adaptação, 14 de turismo e cultura e 93 com tema por confirmar. As 152 ocorrências com sobreposição ou sem correspondência estão marcadas para revisão manual. As prioridades são de triagem.

A classificação por perguntas e cabeçalhos do artefato 15562910789 está pendente por indisponibilidade do executor. Os 92 artigos já mapeados permanecem como referência para o cruzamento das perguntas. Começar pelo núcleo Brasil–Portugal e verificar os casos ambíguos. As classificações provisórias não certificam cobertura nem validação jurídica.

**C04.06 · Revisão das 59 entradas inicialmente prioritárias.** [Matriz de intenções e destinos](planejamento/COTEJO-CONCORRENTE-NUCLEO-59.md) feita a partir do artefato 15562910789. Estado acumulado: 92 artigos com mapeamento anterior por grupos, 59 revistos por intenção dominante e 315 por cotejar pelo conteúdo. O cotejo fino de perguntas e a validação de fontes continuam em aberto. Priorizar procuração, filiação tardia, língua e continuidade da identidade documental.

**C04.06 · Triagem estrutural das entradas restantes.** [315 URLs classificadas pelo conteúdo do CSV](planejamento/TRIAGEM-ESTRUTURAL-315.md). 125 assinaladas para leitura individual. Estado acumulado: 92 por grupos de perguntas, 59 por intenção dominante e 315 triadas pela estrutura. Próximo bloco: validar destinos do núcleo e rever as classificações ambíguas. A cobertura de perguntas e a validação de fontes permanecem abertas.

**C04.06 · Núcleo residual com destinos confirmados.** [11 artigos agrupados em cinco intenções](planejamento/COTEJO-CONCORRENTE-NUCLEO-RESIDUAL.md), com indicação de cobertura atual e fontes primárias de partida. Acumulado: 103 mapeados por grupos, 59 por intenção dominante e 304 triados, dos quais 124 assinalados para revisão individual. Próximo bloco: ambiguidades e fronteira entre nacionalidade, vistos e residência. Redação e validação jurídica em aberto.

**C04.06 · Fronteira de nacionalidade, vistos e residência.** [60 das 124 URLs ambíguas revistas em dez grupos](planejamento/COTEJO-CONCORRENTE-AMBIGUIDADES-60.md). Estado exclusivo: 103 mapeadas por grupos, 59 por intenção dominante, 60 com destino revisto neste recorte e 244 com triagem estrutural sem confirmação, das quais 64 sinalizadas para leitura individual. A principal convergência é a contagem da residência legal, com destino no artigo de naturalização. O levantamento fino e a validação de fontes continuam em aberto.

### C03 / A1 · Guia principal revisto após o levantamento C04.06

Aplicados os grupos N04/N10, V02–V04 e CQ11–CQ15 da matriz. O guia orienta como passar da imagem de pesquisa à certidão, comparar propostas de acompanhamento jurídico, usar a data de análise do IRN e preparar o orçamento antes de encomendar documentos. Acrescentado um convite contextual para avaliação do caso e uma FAQ sobre comparar duas vias.

Perguntas internas do Projeto-Mestre cruzadas: Q001 e Q005–Q009 (escolha da via e requisitos), Q002 e Q010–Q014 (preparação, custos, contratação e documentos), Q003–Q004 (exigências, indeferimento, consulta, lei aplicável). A nova FAQ cobre a comparação de vias. As perguntas especializadas continuam com os destinos da matriz; a ação de atualizar contacto durante um processo e a validação de casos jurídicos específicos exigem tratamento nos artigos operacionais próprios. Preservei os prazos, o regime jurídico já validado e os títulos do índice.

Build local de preview com 74/74 páginas. Playwright em computador e telemóvel confirmou âncoras válidas no HTML, largura, FAQ visível e no JSON-LD e navegação até /contato. Capturas revistas. O build local continua a emitir o aviso de ESLint ausente.

### C04.A6 e C04.A7 · Revisão pós-cotejo do concorrente

Base 0a2a30c, com o guia do PR #102 integrado. Em **C04.A6**, CQ02–CQ04 e Q010–Q014 orientaram o quadro dos três formatos, a resposta sobre breve relato e a orientação para esclarecer a emissão antes da apostila. A busca documental e os custos têm links contextuais. O artigo fica com cerca de 5.007 palavras antes das fontes (meta 4.500). A harmonização do PDF permanece pendente.

Em **C04.A7**, CQ11–CQ12, Q002 e Q201 orientaram o orçamento por item, a FAQ sobre apostila e o exemplo com a taxa já publicada para o Amazonas. Convite discreto para esclarecer a via e os atos prévios. Cerca de 2.463 palavras antes das fontes (meta 3.500). A ampliação da base estadual depende de confirmação das rubricas e vigências. Nenhuma taxa nova foi incorporada.

Build local de preview com 74/74 páginas e aviso de ESLint ausente. Playwright em computador e telemóvel confirmou FAQ visível e no JSON-LD, ausência de transbordamento horizontal global e funcionamento dos links de serviço e contacto. Capturas revistas.

### C04.A8 · Leitura da fila após o cotejo

Base 7217cb0, com C04.A6 e C04.A7 integrados pelo #103. Aplicados CQ13–CQ16, V01/V04 e as dúvidas Q001/Q004. O pilar explica modalidade, conservatória, mês do quadro e a diferença entre fila e consulta individual. FAQ aborda o caso em que a data em análise já passou; a consulta operacional continua no artigo próprio. Acrescentado convite contextual de avaliação conforme a fase e comunicação. Valores da tabela validada preservados. Histórico por mês e expansão do pilar continuam pendentes de dados primários.

Build local 74/74 com aviso de ESLint ausente. Playwright em computador e telemóvel confirmou ausência de transbordamento, FAQ no texto e no JSON-LD, valor de união de facto na tabela e navegação até contacto. Capturas revistas.

### C04.06 · Certidões portuguesas, descoberta do assento

Base 66620d5, com A8 integrado pelo #104. Aplicados G01–G07, V02–V03, F05 e Q02 do fecho temático; perguntas internas Q012 e Q198. O artigo H8 recebe a pesquisa de C9/H21/H22 em secção própria: documentos brasileiros, freguesia, variantes, exemplo fictício, custódia, DigitArq/CRAV e diferença entre imagem e emissão. Três FAQs e ligação contextual para o serviço de busca. Cerca de 1.123 palavras antes das fontes, abaixo da meta orientadora H8 de 2.500; aprofundamento dos casos de custódia e prova específica continua em aberto.

Build local 74/74 com aviso de ESLint ausente. Playwright em computador e telemóvel confirmou FAQ visível e no JSON-LD, largura, navegação para /documentos e estado HTTP. Capturas revistas.

**C03 / A1 · Reensaio da porta de qualidade (02/12/2026).** [Relatório com decisões por alerta](planejamento/auditoria-a1/RELATORIO.md) e [oito perguntas auditadas](planejamento/auditoria-a1/respostas.csv). Código 1 com nove alertas, incluindo duas perguntas abertas. O teste de controlo com URL ausente retornou código 2. Search Console exportado com filtro para a URL exata e últimos três meses: zero linhas na aba Consultas. O método foi repetido com `--gsc` e manteve código 1. Guia e script preservados nesta etapa.

**C03 / A1 e C04.A6 · Higiene v3 e revisão das propostas (02/12/2026).** O build gerou 74 páginas. `resumo-guia.py` retornou 0 e a porta estrita de `lacunas.py` retornou 1. O HTML confirma marcadores de prazo resolvidos e correspondência das 10 perguntas da FAQ com o JSON-LD. O [relatório de execução](planejamento/auditoria-a1/V3-HIGIENE-E-BLOQUEIOS.md) regista as decisões por alerta. O [rascunho](planejamento/auditoria-a1/runner-lacunas/03-copy.md) foi revisto contra o DR e o Modelo 1D. A recomendação do PDF do Next foi harmonizada. A aplicação ao guia, a validação da descarga e a consulta direta aos quadros originais do IRN ficam pendentes.
**C04.06 · H6, H14, H22 e integração de C9 em H8 (03/12/2026).** Três guias novos: antecedentes de outros países (1.557/1.500 palavras), leitura de manuscritos (1.875/1.800) e descoberta da freguesia e do antepassado (2.593/2.500). A intenção de localizar a certidão do avô (C9) fica consolidada em H8, com 3.018 palavras e secção própria. O [relatório](planejamento/PROVA-ESPECIAL-RELATORIO.md) e o [registo por pergunta](planejamento/PROVA-ESPECIAL-REVISAO.json) ligam os comparadores às provas no HTML. A retoma deve conferir a integração de H11 e H12 no PR #130 antes de abrir novas páginas sobre divergências ou retificação.

**C03 / A1 e C04.06 · Porta editorial por evidências.** O [método de cotejo](../scripts/cotejo/METODO-COTEJO-LACUNAS.md) usa as páginas da Cidadania e Visto como referência de cobertura. Para aprovar um artigo ou lote, cada pergunta precisa de decisão própria, com a resposta, a condição, a fonte primária e o próximo passo conferidos no HTML. A revisão identifica o destino principal de cada intenção e demonstra o ganho em cada comparação. Leitura, redação e validação entram no mesmo PR. O guia está associado à página equivalente no mapa. A atualização do script não altera o conteúdo dos artigos.

**C03 / A1 e C04.06 · Decisão final por artigo.** Depois do cotejo com a Cidadania e Visto, pesquisar e ler outra referência relevante. O artigo só fecha se for a melhor opção entre as páginas consultadas e a escolhida para recomendar e citar, com ganhos verificados no HTML. Uma resposta negativa mantém o artigo aberto e exige a lista de melhorias.

**C03 / A1 · Guia finalizado no desenvolvimento (02/12/2026).** O [guia principal](../next-app/content/blog/como-tirar-cidadania-portuguesa.mdx) cobre a apresentação por conta própria, a comparação de vias por preparação e fila, as certidões de netos por elo e a checklist dentro da página. O [relatório final](planejamento/auditoria-a1/GUIA-RELATORIO-FINAL.md) regista código 0, as oito perguntas extraídas, quatro pontos complementares e os dois «sim», depois do cotejo com Cidadania e Visto, Exame Nacionalidade e fontes oficiais. Build e validação visual em computador e telemóvel. A fonte primária do quadro de outubro continua a ser acompanhada em A1-IRN-01. O cutover de produção pertence à sua própria etapa de aprovação.

**A2 · Filiação para filhos de portugueses no Brasil (03/12/2026).** Veredito editorial: recomendaria o [artigo revisto](../next-app/content/blog/cidadania-portuguesa-para-filhos-de-portugueses-o-que-a-lei-exige.mdx) como referência. Explica a filiação após os 18 anos, a exceção judicial e o prazo, os efeitos da atribuição ou aquisição do progenitor e a possível dispensa da certidão portuguesa. O [relatório](planejamento/FILHOS-RELATORIO.md) regista código 0, dez pontos conferidos e validação em computador e telemóvel. A conciliação geral das vias de descendência continua no A2.

**C04.06 · C2, C4/C16 e C12 · Netos (04/12/2026).** Três guias novos, com 6.640 palavras para 6.400 previstas. C2 cobre o checklist por geração. C4 incorpora C16 e distingue canais, remessa, entrada e consulta a partir do Brasil. C12 explica a representação do menor, a prova e a gratuidade. C1 continua como destino de elegibilidade. [Relatório](planejamento/NETOS-RELATORIO.md) e [evidência por pergunta](planejamento/NETOS-REVISAO.json) registam 31 verificações, uma exclusão justificada, código 0 e a inspeção em computador e telemóvel. A maioridade durante o pedido fica em C12-01 no registo de dúvidas. Retoma pelo próximo bloco de descendência com os destinos já existentes.

**A2–A5 · Cinco revisões editoriais (03/12/2026).** Cotejo iniciado na Cidadania e Visto e cruzado com alternativa editorial ou institucional e fontes primárias. Recomendaria como referência os artigos de netos, comparação de filhos/netos/bisnetos, casamento e união estável, naturalização por residência e nascimento em Portugal. O [relatório](planejamento/A2-A5-RELATORIO.md) e o [registo](planejamento/A2-A5-REVISAO.json) identificam 41 pontos validados, código 0 e a decisão de cada artigo. A conciliação geral de descendência e as metas orientadoras de expansão do projeto permanecem no plano. O corte do domínio segue a sua aprovação própria.

**C04.06 · C3, C5/C6 e C14/C13 · Vínculo e descendência (04/12/2026).** Três rotas ampliadas, 6.392 palavras para 6.300 previstas. C3 explica os parâmetros por via e a presunção de língua. C5 incorpora a naturalização brasileira do avô (C6) e liga a certidão do Brasil ao registo português. C14 incorpora a escolha de via quando o progenitor é português (C13). O [relatório](planejamento/DESCENDENCIA-VINCULOS-RELATORIO.md) e o [registo](planejamento/DESCENDENCIA-VINCULOS-REVISAO.json) documentam 28 verificações, código 0 e a inspeção em computador e telemóvel. A redação sobre presunção foi corrigida no #133. A dúvida 76 permanece aberta e os casos internacionais seguem a fase 2. Retoma em C1, com a ampliação da elegibilidade dos netos e ligação às páginas especializadas.

**A6–A8 · Cotejo de documentos, custos e prazos (03/12/2026).** O [relatório](planejamento/A6-A8-RELATORIO.md) e o [registo](planejamento/A6-A8-REVISAO.json) documentam 25 pontos verificados, código 0 e veredito positivo para os três pilares. Cotejo iniciado na Cidadania e Visto e cruzado com fontes oficiais. O checklist no corpo da página foi atualizado. A revisão integral do PDF, a calculadora por estado e a recolha dos quadros primários do IRN continuam como entregas do projeto. Os valores da tabela única e a configuração de produção foram preservados.

**A9–A10 · Lei anotada e pedido a partir do Brasil (03/12/2026).** Revisão editorial validada no desenvolvimento. O [relatório](planejamento/A9-A10-RELATORIO.md) e o [registo por pergunta](planejamento/A9-A10-REVISAO.json) documentam 17 respostas conferidas, uma exclusão justificada, código 0 e a decisão de recomendação para cada página. A9 responde pela leitura de artigos e pela lei aplicável. A10 responde pela escolha de canal, posto, presença, mandato e preparação a partir do Brasil. As metas orientadoras de 5.000 e 3.500 palavras permanecem no plano. O próximo bloco editorial começa em A11.

**A10-JUR-01 · Quadro de jurisdições consulares por estado.** Pendente de acesso ao documento primário do MNE. O PDF indicado como versão de trabalho de 25/03/2026 devolveu erro. Quando estiver acessível, confirmar os estados sem sede, os atos dos postos e as condições de agendamento antes de acrescentar um quadro local. A10 aponta para o diretório e para a comunicação oficial da reforma.

**A9–A10 · Medição da extensão após o merge do #121.** Restam 1.354 palavras para a meta de A9 e 1.765 para A10. Em A9, a expansão deve aprofundar exemplos por disposição, critérios de oposição e efeitos dos registos com os diplomas ao lado da resposta. Em A10, desenvolver cenários de apresentação por via e ampliar a orientação consular à medida que a fonte de A10-JUR-01 esteja disponível. Medir a versão revista com o mesmo método do cotejo.

**C04.06 · C1, B7/C8, D1 e D2 · Elegibilidade e descendência (04/12/2026).** Quatro rotas cobrem 10.357 palavras para 10.300 previstas. C1 trata elegibilidade dos netos. B7 incorpora C8 e cruza a prova de filiação com a finalidade do óbito. D1 cobre os requisitos e as escolhas de D4, D6, D7 e D8. D2 cobre a contagem da residência e a preparação do Brasil (D5). [Relatório](planejamento/DESCENDENCIA-ELEGIBILIDADE-RELATORIO.md) e [registo por pergunta](planejamento/DESCENDENCIA-ELEGIBILIDADE-REVISAO.json) confirmam 40 verificações, código 0 e validação visual. D3 aguarda instrução primária específica, conforme dúvidas 30 e 31. O foco seguinte é casamento e união de facto, começando pelos itens E1–E6.

**C04.06 · Cadência de PRs.** Agrupar os próximos blocos editoriais por tema, validar o build e o HTML localmente e enviar um lote por PR. Evitar envios parciais e redeploys manuais durante a revisão para reduzir os eventos de preview no Vercel.

**A11 · Processo parado ou recusado (03/12/2026).** Meta de 3.000 cumprida com 3.191 palavras distribuídas pelas duas páginas existentes. A demora encaminha para informação, urgência ou avaliação de omissão. O indeferimento explica a notificação, a contagem e as vias de reação. O [relatório](planejamento/A11-RELATORIO.md) e o [registo](planejamento/A11-REVISAO.json) documentam 17 pontos validados, código 0 e a decisão editorial. O artigo de urgência usa a deliberação de 20/05/2026 encontrada no IRN. A cópia para arquivo segue nas dúvidas 42 e 50. Retoma em A12, depois da aprovação, com meta própria de 3.000 palavras.

**A12 · Depois da aprovação (03/12/2026).** Meta cumprida com 3.042 palavras no guia. O conteúdo segue a sequência assento, estado civil, Cartão de Cidadão e passaporte, com respostas complementares sobre voto, filhos, dupla nacionalidade e mudança. A página de passaporte conserva o seu próprio destino e recebeu correções pontuais de validade, tarifas e viagem com dupla nacionalidade, documentadas na ronda 9. O [relatório](planejamento/A12-RELATORIO.md) e o [registo](planejamento/A12-REVISAO.json) documentam 17 pontos validados, código 0 e a decisão editorial. O saldo de extensão em A9 e A10 e o quadro primário A10-JUR-01 continuam no plano.

**A9–A10 · Expansão da lei anotada e do guia para o Brasil (03/12/2026).** Metas cumpridas. A9 tem 5.194 palavras de 5.000 e acrescenta exemplos e prova sobre oposição, filiação, contagem da residência, registo e consolidação. A10 tem 3.569 de 3.500 e detalha a escolha do canal, atos preparatórios, remessa, comprovativos do mandatário e acompanhamento sem senha. O [relatório atualizado](planejamento/A9-A10-RELATORIO.md) e o [registo](planejamento/A9-A10-REVISAO.json) confirmam 23 respostas verificadas e código 0. A10-JUR-01 permanece aberto para o quadro completo por estado. As dúvidas 99 a 101 têm atualização própria na ronda 10.

**A7 / C04.A7 · Custos e calculadora de documentos (03/12/2026).** Meta cumprida com 3.629 de 3.500 palavras. `/quanto-custa` calcula o subtotal de certidões e apostilas em reais, com referências de 2026 para Minas Gerais e Rio de Janeiro e entrada de orçamento para qualquer estado. O cálculo preserva a distinção da taxa em euros. O [relatório](planejamento/A6-A8-RELATORIO.md) regista código 0, 27 pontos no conjunto A6–A8 e validação em computador e telemóvel. A ampliação da base automática a outras UFs continua em C04.A7, com rubrica e vigência próprias por fonte primária.

**C04.06 · H17, H19, H20 e H21 · Prova documental complementar (03/12/2026).** Quatro páginas novas, 6.564 palavras para 6.500 previstas. O [relatório](planejamento/PROVA-COMPLEMENTAR-RELATORIO.md) e o [registo](planejamento/PROVA-COMPLEMENTAR-REVISAO.json) documentam 30 verificações, código 0 e validação em computador e telemóvel. A6 encaminha para identificação, casamento dos pais e formalidades por país. H8 aponta à pesquisa, reprodução e certificação em arquivos. Retoma documental a avaliar: H6 (antecedentes de outros países de residência), H14 (leitura de registos manuscritos) e H22 (pesquisa genealógica), verificando onde aproveitar as páginas existentes.

**C04.06 · H8, H10, H13 e C15 · Prova documental (03/12/2026).** Quatro artigos revistos em conjunto, com 9.126 palavras para 8.700 previstas. Os quatro destinos são busca e emissão em Portugal (H8, 2.871/2.500), retificação brasileira com orientação para o registo português (H10, 2.003/2.000), recuperação de certidões e assentos (H13, 2.041/2.000) e árvore familiar por elos (C15, 2.211/2.200). O [relatório](planejamento/PROVA-DOCUMENTAL-RELATORIO.md) e o [registo por pergunta](planejamento/PROVA-DOCUMENTAL-REVISAO.json) documentam cinco comparações da Cidadania e Visto, 47 respostas verificadas, código 0 e a decisão editorial de cada página. Todas as rotas foram testadas em computador e telemóvel. A retoma dos documentos brasileiros agrupa H3–H5 e H7 por intenção. H11, H12, C9, H21 e H22 mantêm as metas próprias no catálogo.

**C04.06 · H9, H11, H12 e H18 · Registos portugueses e identidade (03/12/2026).** Quatro páginas novas e ligações dos guias de busca e correção. Total de 6.580 palavras para 6.500 previstas. O [relatório](planejamento/REGISTOS-IDENTIDADE-RELATORIO.md) e o [registo](planejamento/REGISTOS-IDENTIDADE-REVISAO.json) documentam 30 verificações, código 0 e validação em computador e telemóvel. A certidão online de óbito tem acesso sem limite de prazo no regime vigente, ao passo que os códigos de nascimento e casamento têm acesso por seis meses. A retificação distingue o dado, o assento e o título de origem. Retoma documental a avaliar: H17, H19, H20 e H21, com manutenção das remissões existentes.

**C04.06 · H3, H4, H5 e H7 · Formalidades documentais (03/12/2026).** Novo artigo de apostila no Brasil e revisão de tradução, antecedentes e validade. Total de 9.119 palavras para 8.900 previstas. O [relatório](planejamento/FORMALIDADES-RELATORIO.md) e o [registo](planejamento/FORMALIDADES-REVISAO.json) documentam 35 verificações, código 0 e validação em computador e telemóvel. A fonte do IRN para tradução foi confirmada. Os 12 meses das certidões civis brasileiras continuam rotulados como referência prática. O registo de dúvidas distingue os 90 dias do emissor brasileiro e os três meses da orientação confirmada pela Kathia. A ampliação estadual de preços permanece em A7. Próximo bloco documental: H1, H2, H15 e H16.

**C04.06 · H1, H2, H15 e H16 · Formato e representação (03/12/2026).** Três páginas novas e uma revista, 7.828 palavras para 7.700 previstas. O [relatório](planejamento/FORMATO-MANDATO-RELATORIO.md) e o [registo](planejamento/FORMATO-MANDATO-REVISAO.json) documentam 49 verificações, código 0 e validação em computador e telemóvel. A6 encaminha para a prova e a forma próprias de cada documento. A preferência por fotocópia na Justiça, a prática da Kathia para imagem ilegível, os limites da e-apostila e a presença consular ficam distinguidos no texto. Retoma documental: H9, H11, H12 e H18, com destinos próprios a avaliar para evitar sobreposição.

**C04.06 · E1–E6 · Casamento e união de facto (04/12/2026).** O lote cobre 13.874 palavras em seis rotas editoriais, com meta de 13.700. A porta de cotejo regista 26 verificações, 28 exclusões justificadas, código 0 e dois vereditos positivos por artigo. Build 99/99 e Playwright em computador e iPhone 13. [Relatório de casamento e união de facto](planejamento/CASAMENTO-UNIAO-RELATORIO.md) · [Continuidade editorial](CONTINUIDADE-EDITORIAL.md).

**C04.06 · E7–E11 · Oposição e alterações da relação (04/12/2026).** Cinco artigos, 7.604 palavras para 7.500 previstas. A redação separa oposição, condições de seis anos ou filhos comuns, divórcio, óbito e nulidade ou anulação. Build 104/104, cotejo código 0 e Playwright em computador e iPhone 13. E10-JUR-01 e E11-JUR-01 seguem no registo de dúvidas. [Relatório de oposição e alterações do vínculo](planejamento/OPOSICAO-VINCULO-RELATORIO.md) · [Continuidade editorial](CONTINUIDADE-EDITORIAL.md).

**C04.06 · E12–E14 e A3 · Fecho de casamento (04/12/2026).** Três guias novos, 4.358 palavras para 4.300 previstas. A3 cumpre 4.006/4.000. O quiz distingue até três anos de mais de três anos na triagem de cônjuges. Build 107/107, cotejo código 0 e Playwright em computador e iPhone 13. Retoma F1–F5. [Relatório](planejamento/CONCLUSAO-CASAMENTO-RELATORIO.md) · [Continuidade editorial](CONTINUIDADE-EDITORIAL.md).

**C04.06 · F1–F5 e A5 · Nascimento em Portugal (04/12/2026).** Cinco rotas validadas, 10.212 palavras para 10.000 previstas. A5/F2 cumpre 3.076/3.000. Build 111/111, cotejo código 0 e Playwright em computador e iPhone 13. Próximo bloco F6–F8. [Relatório](planejamento/NASCIMENTO-PORTUGAL-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).

**C04.06 · F6–F8 · Fecho temático de nascimento em Portugal (04/12/2026).** Três guias, 3.823 palavras para 3.800 previstas. Build 114/114, cotejo código 0 e Playwright em computador e iPhone 13. Retoma G1–G5. [Relatório](planejamento/REGISTOS-NASCIMENTO-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).

**C04.06 · G1–G5 e A4 · Naturalização por residência (04/12/2026).** Cinco rotas, 11.368 palavras para 11.200 previstas, com a meta do pilar A4 aplicada a G1. O lote separa prazo e contagem, condições legais e prova de língua, cultura e subsistência. Build 118/118, cotejo código 0 e Playwright em computador e iPhone 13. Retoma G6–G11. [Relatório](planejamento/NATURALIZACAO-RESIDENCIA-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).

**C04.06 · G6–G11 · Condenações e vias especiais (04/12/2026).** Seis intenções, 9.337 palavras para 9.200 previstas. O lote distingue os limiares da lei retificada, a prova por certificados, a apatridia, o acolhimento, os serviços relevantes e a recuperação depois da perda. Build 123/123, cotejo código 0 e Playwright em computador e iPhone 13. Retoma G12–G14. [Relatório](planejamento/NATURALIZACAO-VIAS-ESPECIAIS-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).

**C04.06 · G12–G14 · CPLP, residentes e ausências (04/12/2026).** Três rotas, 5.222 palavras para 5.200 previstas. Build 124/124, cotejo código 0 e Playwright em computador e iPhone 13. Retoma I1–I5. [Relatório](planejamento/CPLP-RESIDENTES-AUSENCIAS-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).

**C04.06 · I1–I5 · Canais e consulados (04/12/2026).** Cinco rotas, 9.734 palavras para 9.600 previstas. A intervenção consular e a escolha de canal são tratadas separadamente. A10-JUR-01 permanece em aberto para o quadro nacional de jurisdições. Build 127/127, cotejo código 0 e Playwright em computador e iPhone 13. Retoma I6–I10. [Relatório](planejamento/CANAIS-CONSULADOS-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).

**C04.06 · I6–I10 · Instrução e acompanhamento (04/12/2026).** Cinco rotas, 8.791 palavras para 8.700 previstas. Corrigida a correspondência oficial entre os quatro estados e a visualização antiga de sete fases. Build 130/130, cotejo código 0 e Playwright em computador e iPhone 13. Retoma I11–I14. [Relatório](planejamento/INSTRUCAO-ACOMPANHAMENTO-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).

**C04.06 · I11–I14 · Notificações, alterações e urgência (04/12/2026).** Quatro rotas, 6.258 palavras para 6.200 previstas. Critérios de urgência e idade confirmados na deliberação do IRN de 20 de maio. Build 134/134, cotejo código 0 e Playwright em computador e iPhone 13. Retoma J1–J4. [Relatório](planejamento/NOTIFICACOES-URGENCIA-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).

**C04.06 · J1–J4 e A7 · Emolumentos e orçamento (04/12/2026).** Quatro intenções, 8.710 palavras para 8.600 previstas. J4 fica no pilar A7. Corrigidas as dúvidas 102, 107 e 108. Build 137/137, cotejo código 0 e Playwright em computador e iPhone 13. Retoma J5–J10. [Relatório](planejamento/EMOLUMENTOS-CUSTOS-RELATORIO.md) · [Continuidade](CONTINUIDADE-EDITORIAL.md).
