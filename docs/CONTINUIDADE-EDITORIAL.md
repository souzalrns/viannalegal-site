# Continuidade editorial ViannaLegal

## Base confirmada em 4 de dezembro de 2026

A referência inicial de `main` era `2d9daa2dc8b320bc8b52917a391e64710eecec1d`, merge do #135. O histórico confirma #129, #130, #131, #133, #134 e #135, além de #132. A referência depois da integração de F6–F8 é `96ae6fd62321ddc79f96a6f53a7026f11dafaf19`. O [PR #141](https://github.com/souzalrns/viannalegal-site/pull/141), commit `7aa317032746ae5074aa1614fe073d7ac35b6e44`, acrescentou as dúvidas 102 a 106. A dúvida 106 sobre a revisão foi esclarecida na sessão. Mantém-se o fluxo já aprovado de validação local e verificações GitHub antes do merge, com revisão adicional posterior. Voltar a consultar a referência antes de enviar cada bloco.

O [STATUS](STATUS.md) documenta a base antiga do portal. Para o estado do Next e a ordem editorial, usar as entradas datadas do [Projeto Executivo](PROJETO-EXECUTIVO-PORTAL.md), o [catálogo dos 190 conteúdos](planejamento/CATALOGO-EDITORIAL-PROJETO-MESTRE.md) e o [blueprint](planejamento/BLUEPRINT-SITE-ALTO-TRAFEGO.md). Cruzar cada código com os relatórios posteriores, pois o estado de conciliação no catálogo precede vários merges. O cutover de produção pertence à sua própria etapa de aprovação.

## Entregas anteriores confirmadas

As contagens e as metas por artigo constam dos relatórios. Quando duas intenções foram reunidas numa rota, consultar a decisão do relatório antes de criar outra página.

| PR | Conteúdos com validação registada | Palavras/meta do lote |
|---|---|---:|
| [#129](https://github.com/souzalrns/viannalegal-site/pull/129) | [H1, H2, H15 e H16](planejamento/FORMATO-MANDATO-RELATORIO.md) | 7.828/7.700 |
| [#130](https://github.com/souzalrns/viannalegal-site/pull/130) | [H9, H11, H12 e H18](planejamento/REGISTOS-IDENTIDADE-RELATORIO.md) | 6.580/6.500 |
| [#131](https://github.com/souzalrns/viannalegal-site/pull/131) | [H17, H19, H20 e H21](planejamento/PROVA-COMPLEMENTAR-RELATORIO.md) | 6.564/6.500 |
| [#132](https://github.com/souzalrns/viannalegal-site/pull/132) | [H6, H14, H22 e integração de C9 em H8](planejamento/PROVA-ESPECIAL-RELATORIO.md) | Consultar relatório |
| [#133](https://github.com/souzalrns/viannalegal-site/pull/133) | [C2, C4/C16 e C12](planejamento/NETOS-RELATORIO.md) | 6.640/6.400 |
| [#134](https://github.com/souzalrns/viannalegal-site/pull/134) | [C3, C5/C6 e C14/C13](planejamento/DESCENDENCIA-VINCULOS-RELATORIO.md) | 6.392/6.300 |
| [#135](https://github.com/souzalrns/viannalegal-site/pull/135) | [C1, B7/C8, D1 e D2](planejamento/DESCENDENCIA-ELEGIBILIDADE-RELATORIO.md) | 10.357/10.300 |

O [guia A1](planejamento/auditoria-a1/GUIA-RELATORIO-FINAL.md), as [revisões A2–A5](planejamento/A2-A5-RELATORIO.md), os [pilares A6–A8](planejamento/A6-A8-RELATORIO.md) e as entregas [A9–A10](planejamento/A9-A10-RELATORIO.md), [A11](planejamento/A11-RELATORIO.md) e [A12](planejamento/A12-RELATORIO.md) têm evidência anterior. Uma decisão positiva no cotejo antigo e o cumprimento da meta de expansão são verificações distintas. A3 foi concluído com E12–E14, como indicado abaixo. D4, D6, D7 e D8 foram tratados em D1 e D5 em D2. D3 aguarda instrução primária específica (dúvidas 30 e 31).

## E1–E6 · Casamento e união de facto

O [PR #136](https://github.com/souzalrns/viannalegal-site/pull/136) foi integrado na main no commit `7760535d4181f1c53190c53e494ec4c9de700d16`, após validações locais e verificações Vercel aprovadas. O lote inclui seis rotas editoriais e a ligação da página de serviço de transcrição. A meta de cada intenção foi cumprida. O [relatório](planejamento/CASAMENTO-UNIAO-RELATORIO.md) e a [revisão por pergunta](planejamento/CASAMENTO-UNIAO-REVISAO.json) documentam 26 verificações, 28 exclusões justificadas e os dois «sim» de cada artigo.

| Código | Destino editorial | Palavras/meta |
|---|---|---:|
| E1 | [Elegibilidade por casamento ou união estável](../next-app/content/blog/cidadania-portuguesa-por-casamento-ou-uniao-de-facto.mdx) | 3.053/3.000 |
| E2 | [Contagem de mais de três anos](../next-app/content/blog/como-contar-tres-anos-casamento-nacionalidade-portuguesa.mdx) | 2.036/2.000 |
| E3 | [Procedimento de reconhecimento judicial](../next-app/content/blog/reconhecimento-judicial-uniao-de-facto-nacionalidade.mdx) | 2.505/2.500 |
| E4 | [Escritura e sentença brasileira](../next-app/content/blog/uniao-estavel-brasileira-nacionalidade-portuguesa.mdx) | 1.832/1.800 |
| E5 | [Preparação da transcrição do casamento brasileiro](../next-app/content/blog/como-transcrever-casamento-brasileiro-em-portugal.mdx) | 2.209/2.200 |
| E6 | [Documentos da aquisição por casamento](../next-app/content/blog/documentos-nacionalidade-portuguesa-por-casamento.mdx) | 2.239/2.200 |

O E1 usa a rota já existente de A3. A meta de 4.000 palavras do pilar foi cumprida no lote E12–E14, que ampliou os roteiros e as ligações para guias específicos. O E5 serve a preparação autónoma do registo. A rota de serviço permanece disponível para contacto. O H19 responde pela certidão de casamento dos pais na prova de filiação.

## E7–E11 · Oposição e alterações do vínculo

O [PR #137](https://github.com/souzalrns/viannalegal-site/pull/137) foi integrado na main no commit `fae33a0e9403bb2e5a120f41d326ab7c79ce8c3e`, após validações locais e verificações Vercel aprovadas. O [relatório](planejamento/OPOSICAO-VINCULO-RELATORIO.md) e a [revisão por pergunta](planejamento/OPOSICAO-VINCULO-REVISAO.json) identificam 10 verificações, 41 exclusões justificadas e os dois «sim» de cada artigo.

| Código | Destino editorial | Palavras/meta |
|---|---|---:|
| E7 | [Fundamentos e ação de oposição](../next-app/content/blog/oposicao-nacionalidade-portuguesa-casamento.mdx) | 1.818/1.800 |
| E8 | [Mais de seis anos e filhos comuns portugueses](../next-app/content/blog/nacionalidade-casamento-seis-anos-filhos-comuns.mdx) | 1.540/1.500 |
| E9 | [Separação ou divórcio durante o pedido](../next-app/content/blog/divorcio-durante-pedido-nacionalidade-portuguesa.mdx) | 1.616/1.600 |
| E10 | [Falecimento durante o procedimento](../next-app/content/blog/falecimento-conjuge-durante-nacionalidade-portuguesa.mdx) | 1.413/1.400 |
| E11 | [Nulidade ou anulação do casamento](../next-app/content/blog/casamento-anulado-nacionalidade-portuguesa.mdx) | 1.217/1.200 |

O E9 distingue o momento da declaração e o divórcio posterior pelo acórdão TCAS 13069/16. E10-JUR-01 e E11-JUR-01 permanecem no documento de dúvidas para estabelecer tratamento uniforme de casos individuais. O E10 distingue a opinião jurídica específica sobre falecimento da jurisprudência sobre divórcio. O E11 limita a proteção expressa à nacionalidade adquirida de boa-fé e separa a análise de pedidos em curso.

## E12–E14 e A3 · Fecho temático de casamento

O [PR #138](https://github.com/souzalrns/viannalegal-site/pull/138) foi integrado na main no commit `c0c8ea2fada5180b8c41dbab4ac788c074bdcfd0`, após validações locais e verificações Vercel aprovadas. O [relatório](planejamento/CONCLUSAO-CASAMENTO-RELATORIO.md) e a [revisão](planejamento/CONCLUSAO-CASAMENTO-REVISAO.json) registam 14 verificações, 23 exclusões de âmbito e os dois «sim» por artigo.

| Código | Destino | Palavras/meta |
|---|---|---:|
| E12 | [Transcrição de casamento celebrado fora do Brasil](../next-app/content/blog/transcrever-casamento-celebrado-fora-do-brasil-portugal.mdx) | 1.628/1.600 |
| E13 | [Prazo da nacionalidade por casamento](../next-app/content/blog/quanto-tempo-demora-nacionalidade-portuguesa-casamento.mdx) | 1.516/1.500 |
| E14 | [Prova de português para cônjuges](../next-app/content/blog/prova-portugues-nacionalidade-por-casamento.mdx) | 1.214/1.200 |
| A3 | [Pilar de casamento e união de facto](../next-app/content/blog/cidadania-portuguesa-por-casamento-ou-uniao-de-facto.mdx) | 4.006/4.000 |

A tabela única de prazos foi preservada. O quiz passou a distinguir «Até 3 anos» e «Mais de 3 anos», com testes nos dois caminhos. A transcrição brasileira fica no E5. O E12 responde à celebração noutro país e aos documentos de origens diferentes.

## F1–F5 e A5 · Nascimento em Portugal

O [PR #139](https://github.com/souzalrns/viannalegal-site/pull/139) foi integrado na main no commit `f829c229e407bfcb855593aafefd117f5f6bfc6b`, após validações locais e verificações Vercel aprovadas. [Relatório](planejamento/NASCIMENTO-PORTUGAL-RELATORIO.md) e [revisão](planejamento/NASCIMENTO-PORTUGAL-REVISAO.json) documentam 13 verificações, 22 exclusões de âmbito e dois «sim» por artigo.

| Código | Destino editorial | Palavras/meta |
|---|---|---:|
| F1 | [Verificar nacionalidade de quem nasceu em Portugal](../next-app/content/blog/nasci-em-portugal-sou-portugues.mdx) | 2.222/2.200 |
| F2/A5 | [Três vias originárias para filhos de estrangeiros](../next-app/content/blog/filhos-nascidos-em-portugal-nova-lei-2026.mdx) | 3.076/3.000 |
| F3 | [Prova de residência legal de um progenitor](../next-app/content/blog/provar-residencia-legal-pais-filho-nascido-portugal.mdx) | 1.615/1.600 |
| F4 | [Naturalização de menor e escolaridade](../next-app/content/blog/naturalizacao-menor-nascido-portugal-escolaridade.mdx) | 1.804/1.800 |
| F5 | [Nascido em Portugal sem outra nacionalidade](../next-app/content/blog/nascido-portugal-sem-outra-nacionalidade.mdx) | 1.495/1.400 |

F2 ocupa a rota A5 e cumpre a meta maior do pilar. F4 separa as listas da Justiça ainda redigidas segundo a lei anterior dos requisitos cumulativos de 2026. A forma atual de instrução fica em F4-JUR-01. F5 identifica a diferença entre a alínea g) e o procedimento de estatuto de apátrida estabelecido pela Lei n.º 47/2026.

## F6–F8 · Registo, taxas e perguntas frequentes

O [PR #140](https://github.com/souzalrns/viannalegal-site/pull/140) foi integrado na main no commit `96ae6fd62321ddc79f96a6f53a7026f11dafaf19`, após validações locais e verificações Vercel aprovadas. O [relatório](planejamento/REGISTOS-NASCIMENTO-RELATORIO.md) e a [revisão](planejamento/REGISTOS-NASCIMENTO-REVISAO.json) registam seis verificações, 15 exclusões e a evidência individual.

| Código | Destino editorial | Palavras/meta |
|---|---|---:|
| F6 | [Taxas e gratuitidade](../next-app/content/blog/taxas-nacionalidade-filho-nascido-portugal.mdx) | 1.404/1.400 |
| F7 | [Presunção de nascimento para recém-nascidos expostos](../next-app/content/blog/recem-nascido-exposto-presuncao-nascimento-portugal.mdx) | 915/900 |
| F8 | [Perguntas de famílias brasileiras](../next-app/content/blog/perguntas-familias-brasileiras-filho-nascido-portugal.mdx) | 1.504/1.500 |

## G1–G5 e A4 · Naturalização por residência

Cinco rotas validadas localmente e enviadas no [PR #143](https://github.com/souzalrns/viannalegal-site/pull/143), com os dois estados Vercel e a verificação de comentários aprovados. O #143 foi integrado na main no commit `851b3574d02503f316eace3eb05f03e8ebe4f4f3`. O [PR #142](https://github.com/souzalrns/viannalegal-site/pull/142) acrescentou as dúvidas 107–111 à main. G1 ocupa a rota A4 e cumpre a meta superior de 4.000 palavras. O [relatório](planejamento/NATURALIZACAO-RESIDENCIA-RELATORIO.md) e a [revisão por pergunta](planejamento/NATURALIZACAO-RESIDENCIA-REVISAO.json) registam as fontes, metas, evidências e dois «sim» de cada artigo.

| Código | Intenção | Palavras/meta |
|---|---|---:|
| G1/A4 | Prazo geral de sete ou dez anos e preparação do pedido | 4.010/4.000 |
| G2 | Cálculo de períodos, janelas, sobreposição e renovação | 2.021/2.000 |
| G3 | Teste ou certificado de português e presunção | 2.250/2.200 |
| G4 | Cultura, história e símbolos nacionais | 1.560/1.500 |
| G5 | Capacidade para assegurar a subsistência | 1.527/1.500 |

## G6–G11 · Condenações e vias especiais

O [PR #144](https://github.com/souzalrns/viannalegal-site/pull/144) foi integrado na main no commit `13a552fb966a36cab5099bd4969d58c5d451825d` depois das validações locais e dos checks do Vercel. G7 aproveita H6. G6 e G8–G11 são novos. As seis intenções somam 9.337 palavras para 9.200 previstas. Os [resultados por intenção](planejamento/NATURALIZACAO-VIAS-ESPECIAIS-RELATORIO.md) e a [revisão por pergunta](planejamento/NATURALIZACAO-VIAS-ESPECIAIS-REVISAO.json) fixam as metas, as evidências e os dois «sim». A Declaração de Retificação n.º 17/2026/1 corrige o n.º 11 do art. 6.º no mesmo Diário da República da publicação inicial. As questões G8-JUR-01 e G9-JUR-01 estão no [registo de dúvidas](DUVIDAS.md).

## G12–G14 · CPLP, residentes e ausências

O [PR #145](https://github.com/souzalrns/viannalegal-site/pull/145) foi integrado na main no commit `0015bbfdf43b194a79ed49e67f0757a86a73c825`, com build, cotejo, Playwright e checks Vercel aprovados. G12 cumpriu 1.613/1.600, G13 2.205/2.200 e G14 1.404/1.400. O [relatório](planejamento/CPLP-RESIDENTES-AUSENCIAS-RELATORIO.md) e a [revisão por pergunta](planejamento/CPLP-RESIDENTES-AUSENCIAS-REVISAO.json) registam as fontes, a correção da transição no artigo CPLP e os dois «sim».

## I1–I5 · Canais e consulados

O [PR #146](https://github.com/souzalrns/viannalegal-site/pull/146) foi integrado na main no commit `4ec83f64a3938415f968090a2ebf3b50f60b6bfd`, com cinco rotas validadas. Metas individuais e evidências no [relatório](planejamento/CANAIS-CONSULADOS-RELATORIO.md) e na [revisão](planejamento/CANAIS-CONSULADOS-REVISAO.json). O quadro nacional de jurisdições permanece em A10-JUR-01; o guia mantém a regra aprovada de confirmar o ato e o posto em fonte institucional.

## I6–I10 · Instrução e acompanhamento

O [PR #147](https://github.com/souzalrns/viannalegal-site/pull/147) foi integrado na main no commit `114927754580a60ee2b908f80ed6ec9e7ad43fef`, com cinco rotas validadas. Metas individuais e evidências no [relatório](planejamento/INSTRUCAO-ACOMPANHAMENTO-RELATORIO.md) e na [revisão](planejamento/INSTRUCAO-ACOMPANHAMENTO-REVISAO.json). Foi corrigida a referência desatualizada a oito fases. A página oficial tem quatro estados e apresenta a correspondência com os sete antigos. O processo de como recolher biometria continua dependente da instrução aplicável, com revisão do estado do diploma anunciado em outubro.

## I11–I14 · Notificações, alterações e urgência

O [PR #148](https://github.com/souzalrns/viannalegal-site/pull/148) foi integrado na main no commit `04be7589a5e35c57b8472e3650b307bc954868fd`, com quatro páginas validadas. Metas individuais e evidências no [relatório](planejamento/NOTIFICACOES-URGENCIA-RELATORIO.md) e na [revisão](planejamento/NOTIFICACOES-URGENCIA-REVISAO.json). A [deliberação do IRN de 20 de maio](https://irn.justica.gov.pt/API/IRNJUSTICA.DocumentPro/file/2026-05-20-uniformizacao-criterios-urgencia-nacionalidade) confirma a idade de 75 anos como fundamento de urgência e estabelece pressupostos, regras de representação e competência do conservador.

## J1–J4 e A7 · Emolumentos e orçamento

Três guias de rubricas e um pilar revisto. J4 ocupa a rota A7 e cumpre a meta superior de 3.500 palavras. O [relatório](planejamento/EMOLUMENTOS-CUSTOS-RELATORIO.md) e a [revisão](planejamento/EMOLUMENTOS-CUSTOS-REVISAO.json) dão as metas, as evidências e os dois «sim». A conferência no TJRJ sustenta o valor de referência anterior, antes do ISS. Foram resolvidas as dúvidas 102, 107 e 108.

## J5–J10 e A8 · Prazos, pendências e transição

O [PR #150](https://github.com/souzalrns/viannalegal-site/pull/150) foi integrado na main no commit `5c0c2f8d1ae4c1009954cf1607b7582cc59e1bd0`, após build 139/139, dez testes, 11 verificações estritas, 33 exclusões justificadas, sete rotas em computador e iPhone e três checks do Vercel. O [relatório J5–J10](planejamento/PRAZOS-TRANSICAO-RELATORIO.md) e a [revisão](planejamento/PRAZOS-TRANSICAO-REVISAO.json) identificam os seis destinos, metas, evidências e decisões. A dúvida 109 foi corrigida nos dois artigos que a originaram. A aplicação a expedições postais limítrofes em maio de 2026 permanece para análise individual pela advogada.

## K1–K5 · Indeferimento, reação, oposição e nulidade

O [PR #151](https://github.com/souzalrns/viannalegal-site/pull/151) foi integrado na main no commit `17073a0bbee245f0df8b742990f4daf0f9ccb00e`, após build 143/143, dez testes, nove verificações de cotejo, 33 exclusões justificadas, seis rotas em computador e iPhone e três verificações do Vercel. Foram corrigidas a referência ao prazo judicial no guia existente e as relações entre notificação administrativa, citação, decisão e registo. O [relatório](planejamento/INDEFERIMENTOS-OPOSICAO-RELATORIO.md) e a [revisão](planejamento/INDEFERIMENTOS-OPOSICAO-REVISAO.json) registam as metas, evidências, cotejo estrito e testes.

## K6–K10 · Consolidação, perda e suspensão

O [PR #152](https://github.com/souzalrns/viannalegal-site/pull/152) foi integrado na main por squash em `f650eb8`. A árvore do squash é idêntica à árvore validada localmente. Os checks remotos conservaram a falha por quota. A main passou depois a `ba14e54` pelo [PR #153](https://github.com/souzalrns/viannalegal-site/pull/153), de dependências do Vite. O [relatório](planejamento/PERDA-SUSPENSAO-RELATORIO.md) e a [revisão](planejamento/PERDA-SUSPENSAO-REVISAO.json) registam as metas, evidências e testes. A orientação legislativa sobre suspensão distingue o antigo art. 13.º do mecanismo do art. 6.º, n.º 16, conforme o regime transitório.

## L1–L5 · Documentos e atos pós-aprovação

Os cinco guias foram integrados na main pelo [PR #154](https://github.com/souzalrns/viannalegal-site/pull/154), commit `0fa532ddf5228b1b5aff03079ed45ca7b8032baf`. As duas verificações do Vercel e a verificação de comentários passaram. O [relatório](planejamento/DOCUMENTOS-POS-APROVACAO-RELATORIO.md) e a [revisão](planejamento/DOCUMENTOS-POS-APROVACAO-REVISAO.json) registam as metas e as evidências. A validade de cinco anos, as taxas e a entrega foram conferidas nas fontes oficiais para as dúvidas 105 e 111.

## L6–L10 · Direitos e conservação da nacionalidade

Os cinco guias foram integrados na main pelo [PR #155](https://github.com/souzalrns/viannalegal-site/pull/155), commit `903bafb2afcf91efd6dbe6073ef6e8ca8f507636`. A árvore integrada coincide com a validada localmente. Os checks do Vercel ficaram com falha por quota. A12 liga aos cinco guias. O [relatório](planejamento/DIREITOS-CIDADAO-RELATORIO.md) e a [revisão](planejamento/DIREITOS-CIDADAO-REVISAO.json) registam as contagens, os dois SIM para cada intenção e os comandos de reprodução.

## L11–L12 · Renovação documental e instalação em Portugal

Concluídos e validados localmente na branch `editorial/lote-mudanca-portugal`. L11 tem 1406/1400 palavras e L12 tem 2204/2200. Ambos passaram no cotejo com zero falhas. Build 159/159 e Playwright aprovado em três rotas, incluindo A12, em computador e iPhone 13. A12 liga aos dois guias. O [relatório](planejamento/MUDANCA-RENOVACAO-RELATORIO.md) contém as decisões e os comandos. Capturas em `/workspace/shared/downloads/viannalegal-mudanca`. Incluídos no lote com M1 e M2.

## M2 · Nacionalidade brasileira ao obter a portuguesa

Guia concluído na branch `editorial/lote-mudanca-portugal`, com 1.581 de 1.500 palavras. A12, K7 e a página de dupla cidadania ligam a M2. A evidência dos dois SIM, o cotejo e os comandos estão no [relatório](planejamento/NACIONALIDADE-BRASILEIRA-RELATORIO.md).

## M1 · Dupla nacionalidade e conciliação de M12

M1 foi ampliado na rota existente `dupla-cidadania-brasil-portugal-vantagens`, com 2243 de 2200 palavras. M12 tem uma página própria na main. A atualização corrige a explicação da regra brasileira e distingue as exigências do terceiro Estado. M12 conserva o estado de cobertura parcial até atingir a meta e passar no cotejo dedicado. [Relatório conjunto](planejamento/DUPLA-CIDADANIA-RELATORIO.md).

O lote L11, L12, M1 e M2 foi integrado no [PR #177](https://github.com/souzalrns/viannalegal-site/pull/177), commit `a62c8e53001d859a4e0fa3a484de333899194fc8`, com as três verificações remotas aprovadas. A correção de M12 e as ligações em A12 e K7 também foram integradas. O build e o cotejo final foram executados após incorporar a main em `eeb7006`.

## M12 · Cidadania portuguesa com outra nacionalidade

Concluído e validado localmente na rota existente com 1501 de 1500 palavras. Build 161/161, dez testes, cotejo sem ocorrências e Playwright em três rotas em computador e iPhone 13. O [relatório M12](planejamento/MULTIPLA-NACIONALIDADE-RELATORIO.md) contém as decisões e os comandos. Capturas em `/workspace/shared/downloads/viannalegal-m12`.

## M3 · IRS e IFICI

Concluído e validado localmente na rota existente com 2204 de 2200 palavras. Build e dez testes aprovados, cotejo sem ocorrências e Playwright em duas rotas nos perfis computador e iPhone 13. [Relatório M3](planejamento/IRS-IFICI-RELATORIO.md).

## M4 · Compra de imóvel, IMT e Imposto do Selo

Concluído e validado localmente na rota existente com 2007 de 2000 palavras. Build e dez testes aprovados, cotejo sem ocorrências e Playwright em computador e iPhone 13. [Relatório M4](planejamento/COMPRA-IMOVEL-RELATORIO.md).

## M5–M6 · Herança e deveres militares

Guias completos nas rotas existentes, com 1800 de 1800 e 1500 de 1500 palavras. M5 distingue a competência e lei sucessórias, o Imposto do Selo e a nacionalidade por descendência. M6 distingue o Dia da Defesa Nacional do serviço em tempo de paz e do alistamento brasileiro. [Relatório conjunto M3–M6 e M12](planejamento/HERANCA-DEVERES-RELATORIO.md).
 O lote M3–M6 e M12 foi integrado no [PR #192](https://github.com/souzalrns/viannalegal-site/pull/192), commit `d912dbcf2dffcafbf2da3fd5bdf98b3bd3cb643a`, com as três verificações remotas aprovadas.

## M9 · Viver entre Brasil e Portugal

Concluído e validado localmente na rota existente com 1600 palavras. Build, dez testes, cotejo e Playwright em computador e iPhone aprovados. [Relatório M9](planejamento/VIDA-ENTRE-PAISES-RELATORIO.md).

## M8 · Trabalho, estudo e naturalização portuguesa

Concluído e validado localmente com 1501 palavras. Build, dez testes, cotejo e Playwright em computador e iPhone aprovados. [Relatório M8](planejamento/TRABALHO-ESTUDO-NACIONALIDADE-RELATORIO.md).

## Lote de filiação · B2–B9 na lista e B11–B12

O [PR #208](https://github.com/souzalrns/viannalegal-site/pull/208) foi integrado na main em `b0e3f4a17c574a92076515655210d74c97c86749`, com os três checks aprovados. Validação fechada em B2, B3, B4, B5, B6, B8, B9, B11 e B12. B9 reaproveita a cobertura de L5. M8 e M9, já validados, integram o mesmo lote. O [relatório conjunto](planejamento/FILIACAO-REPRESENTACAO-RELATORIO.md) liga a evidência por intenção, as rotas e os comandos.

## C10, C11 e O9 · Certidões e grafias dos ascendentes

Cobertura de C10 confirmada em H8. C11 e O9 validados em H12, incluindo o exemplo António e Antônio. O [relatório](planejamento/REGISTOS-ASCENDENTES-RELATORIO.md) conserva os cotejos e a validação de três páginas.

## N2, N5 e N6 · Canais e representação

Validação local fechada em N2, N5 e N6, nas rotas de pedido online e de canais. O [relatório](planejamento/CANAIS-REPRESENTACAO-CONCILIACAO.md) conserva as decisões e os comandos. Estas intenções e C10, C11 e O9 foram integradas no [PR #209](https://github.com/souzalrns/viannalegal-site/pull/209), commit `c364b8214c24535c58498c7415bd9549bb445540`, com os três checks remotos aprovados.

## O4 e O6 · Antecedentes e cumprimento de pena

Validação local fechada em O4 e O6 nas duas rotas existentes. O4, O6 e P2 foram integrados na main pelo [PR #213](https://github.com/souzalrns/viannalegal-site/pull/213), commit `65d7032339d4fde12441505973735e7b149a05e5`, com os três checks remotos aprovados. [Relatório conjunto](planejamento/ANTECEDENTES-CUMPRIMENTO-RELATORIO.md).

## Próximo bloco exato

O lote N1, N3 e O5 revê as rotas de escolha de advogado e canais de apresentação. Metas de 2500, 1500 e 1400 palavras. Os totais apurados no HTML foram 2635 para N1/N3 e 3164 para O5. Integrado na main pelo [PR #214](https://github.com/souzalrns/viannalegal-site/pull/214), commit `8cd24fe74d4d95d12e83ea8bcbb41f127e19d8ca`, com os três checks remotos aprovados. Consultar o [relatório de representação e inscrição](planejamento/REPRESENTACAO-ORDEM-RELATORIO.md).

O2, M10 e M11 foram integrados na main pelo [PR #215](https://github.com/souzalrns/viannalegal-site/pull/215), commit `9a1778a1c97a69f9b45b5d1090a231685a85c36f`, com três checks remotos aprovados. Validação local em lote com 2068, 2664 e 2537 palavras no HTML, build, dez testes, cotejo estrito sem falhas e Playwright em computador e iPhone 13. [Relatório de O2](planejamento/ASCENDENTE-DUPLA-NACIONALIDADE-RELATORIO.md) · [Relatório de M10 e M11](planejamento/DIREITOS-DEVERES-MITOS-RELATORIO.md).

O10, C7 e O1 foram integrados na main pelo [PR #217](https://github.com/souzalrns/viannalegal-site/pull/217), commit `9d1d401eb0af3c220a0c1a55ec9c1b6bcba28f07`, com os três checks remotos aprovados. O Decreto-Lei 30-A/2015 está disponível na base da Procuradoria-Geral Distrital de Lisboa. O Acórdão 319/1989 do Tribunal Constitucional transcreve os artigos do Decreto-Lei 308-A/75 e distingue Macau, o antigo Estado da Índia e os territórios africanos. [Relatório de fontes históricas](planejamento/FONTES-HISTORICAS-RELATORIO.md).

B10, O3 e N4 também foram integrados no PR #217. B10 distingue a alínea b) no nascimento no estrangeiro e O3 examina a condição da alínea f) para filho de estrangeiros nascido em Portugal. N4 acrescenta instruções para verificar a identidade e cobranças. [Relatório de serviço ao Estado e prevenção de golpes](planejamento/SERVICO-ESTADO-GOLPES-RELATORIO.md).

P6, P7, O7, O8, D3, M7 e P3 foram integrados na main pelo [PR #218](https://github.com/souzalrns/viannalegal-site/pull/218), commit `47c7452800a20acc715cc191859dfae1b5ac0e27`, com os três checks remotos aprovados. O inventário conferido nesse commit tem 189 de 190 intenções com cobertura integrada ou cotejo aprovado, incluindo 33 das 34 prioritárias. D3 preserva as decisões 30 e 31. M7 foi conferido na redação da Lei n.º 23/2007 disponível na PGDL. P3 contém a atualização de dezembro com as origens e datas discriminadas. [Relatório do lote](planejamento/CANAIS-JURISPRUDENCIA-RELATORIO.md).

P9 ganhou o ranking histórico de 2012 atribuído ao IRN e recuperado no Arquivo.pt. A rota distingue a ordem publicada das contagens por país e do indicador de aquisições do Eurostat. Permanece por confirmar uma série de entradas por nacionalidade do requerente, com datas e definição de contagem. Consultar a [trilha de pesquisa](planejamento/rascunhos/P3-P9-ESTATISTICAS-IRN.md).

Em paralelo com Macau e Goa, retomar as intenções legislativas P1–P5 e P8–P10 nas páginas existentes. P10 ganhou uma secção sobre a retificação de 18 de maio, a partir da declaração guardada em `next-app/public/leis`. P8 ganhou cronologia no guia anotado. P8 e P10 validados localmente com build, cotejo e Playwright. [Relatório da cronologia e retificação](planejamento/CRONOLOGIA-RETIFICACAO-RELATORIO.md). P1, P4 e P5 foram validados na rota partilhada com 3505 palavras. O lote P1, P4, P5, P8 e P10 foi integrado pelo [PR #211](https://github.com/souzalrns/viannalegal-site/pull/211), commit `0da5d35663fd3e30612b4f117a6847df56bf7ade`, com os três checks remotos aprovados. Ver [relatório do lote da reforma](planejamento/REFORMA-2026-RELATORIO.md). P2 foi concluído e validado localmente com 1805 palavras. [Relatório de regulamentação](planejamento/REGULAMENTO-2026-RELATORIO.md). P3 e P9 têm [rascunho e trilha de fontes](planejamento/rascunhos/P3-P9-ESTATISTICAS-IRN.md). A pesquisa em dados.gov.pt não encontrou série de pedidos. O Eurostat fornece aquisições por nacionalidade anterior, um indicador diferente. P3 e P9 permanecem pendentes de dados adequados. As três entregas validadas seguem agrupadas.

Fechar **C7 e O1** no [mapa das 34 intenções](planejamento/CONCILIACAO-34-INTENCOES.md), aproveitando as rotas de Macau e Goa, busca de certidões e divergências de nome. C7 e O1 partilham a rota de Macau e Goa. Há um [rascunho](planejamento/rascunhos/C7-O1-MACAU-GOA.md). Confirmar a legislação histórica por território antes de enviar o lote conjunto. O Arquivo de Macau e o portal Goa Online foram consultados. O Diário da República devolveu uma página sem o texto do Decreto-Lei n.º 308-A/75. Em paralelo, N3 ganhou um roteiro de pesquisa por cédula, nome e conselho regional, a partir da pesquisa oficial da Ordem dos Advogados. Cotejar esse roteiro com N1 antes de fechar. Depois seguir com N1–N6 presentes no mapa e os restantes códigos. M7 continua com rascunho e depende de confirmação da fonte oficial sobre ARI. M10 e M11 seguem na fila das páginas candidatas.

### Fontes e pendências jurídicas

- [Lei da Nacionalidade, art. 3.º](https://diariodarepublica.pt/dr/legislacao-consolidada/lei/1981-34536975-1123773275), [art. 9.º](https://diariodarepublica.pt/dr/legislacao-consolidada/lei/1981-34536975-115625162) e [orientação do Portal da Justiça](https://justica.gov.pt/Como-obter-nacionalidade-portuguesa/E-casado-ou-vive-em-uniao-de-facto-com-um-portugues-ha-mais-de-3-anos).
- E2 e E5. [Código do Registo Civil, art. 188.º](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/1995-34525275-58581429) e [serviço gov.pt](https://www2.gov.pt/pt/servicos/realizar-o-processo-de-transcricao-do-assento-de-casamento-no-estrangeiro).
- E3 e E4. [Acórdão uniformizador n.º 10/2022](https://diariodarepublica.pt/dr/detalhe/acordao-supremo-tribunal-justica/10-2022-203840768) e [Regulamento, art. 14.º](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175-180718700). Preservar a prática já confirmada sobre sentença brasileira confirmada em Portugal ([G3](DUVIDAS.md)).
- A confirmação pela Kathia do intervalo de transcrição no PDF continua na dúvida 79. Preservar a decisão 5 sobre o prazo de referência e a decisão 70 sobre os emolumentos. A10-JUR-01 continua pendente para o quadro consular completo.
- O ajuste das opções do quiz de cônjuges foi validado. E3-JUR-01, E10-JUR-01 e E11-JUR-01 permanecem no documento de dúvidas.

## Metodologia e reprodução

Para cada intenção, reunir perguntas reais e cotejar a Cidadania e Visto e as outras melhores referências. Recuperar o acervo antigo e o atual. Conferir legislação vigente e transição, orientação do serviço e prática confirmada, com fontes identificadas ao lado da resposta. Trabalhar SEO, GEO, AEO e E-E-A-T com respostas verificáveis, autoria, datas e títulos úteis. Atingir a meta individual sem enchimento. Conferir sobreposição, ligações internas, canónico, sitemap, metadados e dados estruturados no HTML. Validar em computador e telemóvel. Fundamentar os dois «sim» por artigo, com ganhos verificáveis face às páginas consultadas e condições de recomendação e citação. Os vereditos não medem ranking nem frequência de citação.

```bash
git fetch origin main
git log --first-parent --oneline origin/main -12
npm ci --prefix next-app --cache /tmp/vianna-npm
NEXT_TELEMETRY_DISABLED=1 npm --prefix next-app run build
python -m venv /tmp/vianna-editorial
/tmp/vianna-editorial/bin/pip --cache-dir /tmp/vianna-pip install beautifulsoup4 playwright
PYTHONDONTWRITEBYTECODE=1 /tmp/vianna-editorial/bin/python scripts/cotejo/test_lacunas.py
/tmp/vianna-editorial/bin/python scripts/cotejo/lacunas.py \
  --csv docs/planejamento/CASAMENTO-UNIAO-ESTRUTURA.csv \
  --mapa docs/planejamento/CASAMENTO-UNIAO-MAPA-COTEJO.csv \
  --revisao docs/planejamento/CASAMENTO-UNIAO-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
npm --prefix next-app run start -- --hostname 127.0.0.1 --port 3100
# Num segundo terminal, com o servidor já em execução.
/tmp/vianna-editorial/bin/python scripts/cotejo/validar_casamento.py \
  --base http://127.0.0.1:3100 --chromium /usr/bin/chromium --capturas /tmp/vianna-capturas
```

A extração deste lote usou o HTML público das três páginas de referência. Para novos lotes, reutilizar o [workflow de extração](../.github/workflows/cotejo-estrutura.yml), o artefato `estrutura-csv` ou o [extrator local](../scripts/cotejo/LEIA-ME.md) e o [método de evidências](../scripts/cotejo/METODO-COTEJO-LACUNAS.md).

O build da base gerou 94/94 páginas e o do lote gerou 99/99. Os dez testes unitários passaram. A porta estrita retornou 0. Playwright conferiu sete rotas em computador e iPhone 13. Nesta sessão o cache do npm foi apontado para `/tmp` porque o cache padrão não estava gravável. Validar o próximo lote localmente antes do envio remoto e agrupar as alterações num PR.

Para repetir a porta estrita de E7–E11, usar o mesmo comando com os arquivos `OPOSICAO-VINCULO-ESTRUTURA.csv`, `OPOSICAO-VINCULO-MAPA-COTEJO.csv` e `OPOSICAO-VINCULO-REVISAO.json`. Build 104/104. O Playwright aceita `--rota` repetido para as cinco rotas da tabela e a rota do E1.

Para E12–E14 e A3, usar `CONCLUSAO-CASAMENTO-ESTRUTURA.csv`, `CONCLUSAO-CASAMENTO-MAPA-COTEJO.csv` e `CONCLUSAO-CASAMENTO-REVISAO.json` com a porta de cotejo. Build 107/107. No Playwright, indicar A3, E5, E7 e E12–E14 com `--rota` e usar `--quiz-casamento` para a triagem.

Para F1–F5 e A5, usar `NASCIMENTO-PORTUGAL-ESTRUTURA.csv`, `NASCIMENTO-PORTUGAL-MAPA-COTEJO.csv` e `NASCIMENTO-PORTUGAL-REVISAO.json` com a porta de cotejo. Build 111/111. No Playwright, indicar as cinco rotas da tabela com `--rota`.

Para F6–F8, usar `REGISTOS-NASCIMENTO-ESTRUTURA.csv`, `REGISTOS-NASCIMENTO-MAPA-COTEJO.csv` e `REGISTOS-NASCIMENTO-REVISAO.json`. Build 114/114. No Playwright, indicar F6–F8 e A5 com `--rota`.

Para G1–G5, usar `NATURALIZACAO-RESIDENCIA-ESTRUTURA.csv`, `NATURALIZACAO-RESIDENCIA-MAPA-COTEJO.csv` e `NATURALIZACAO-RESIDENCIA-REVISAO.json`. Build 118/118. No Playwright, indicar as cinco rotas do relatório com `--rota`. Os resultados locais e capturas ficaram em `/workspace/shared/downloads/viannalegal-naturalizacao`. Reconfirmar o estado de publicação do diploma anunciado em 29 de outubro antes de incluir novas instruções; o Modelo 6.1 já identifica rubricas documentais sem uma especificação geral dos comprovativos de subsistência ou formato da avaliação dos novos conhecimentos.

Para G6–G11, usar `NATURALIZACAO-VIAS-ESPECIAIS-ESTRUTURA.csv`, `NATURALIZACAO-VIAS-ESPECIAIS-MAPA-COTEJO.csv` e `NATURALIZACAO-VIAS-ESPECIAIS-REVISAO.json`. Build 123/123. No Playwright, indicar as seis rotas do relatório e A4 com `--rota`. Capturas em `/workspace/shared/downloads/viannalegal-vias-especiais`.

Para G12–G14, usar `CPLP-RESIDENTES-AUSENCIAS-ESTRUTURA.csv`, `CPLP-RESIDENTES-AUSENCIAS-MAPA-COTEJO.csv` e `CPLP-RESIDENTES-AUSENCIAS-REVISAO.json`. Build 124/124. No Playwright, indicar G12–G14 e G2. Capturas em `/workspace/shared/downloads/viannalegal-cplp`.

Para I1–I5, usar `CANAIS-CONSULADOS-ESTRUTURA.csv`, `CANAIS-CONSULADOS-MAPA-COTEJO.csv` e `CANAIS-CONSULADOS-REVISAO.json`. Build 127/127. No Playwright, indicar as cinco rotas do relatório. Capturas em `/workspace/shared/downloads/viannalegal-canais`.

Para I6–I10, usar `INSTRUCAO-ACOMPANHAMENTO-ESTRUTURA.csv`, `INSTRUCAO-ACOMPANHAMENTO-MAPA-COTEJO.csv` e `INSTRUCAO-ACOMPANHAMENTO-REVISAO.json`. Build 130/130. No Playwright, indicar as cinco rotas do relatório. Capturas em `/workspace/shared/downloads/viannalegal-instrucao`.

Para I11–I14, usar `NOTIFICACOES-URGENCIA-ESTRUTURA.csv`, `NOTIFICACOES-URGENCIA-MAPA-COTEJO.csv` e `NOTIFICACOES-URGENCIA-REVISAO.json`. Build 134/134. No Playwright, indicar as quatro rotas do relatório. Capturas em `/workspace/shared/downloads/viannalegal-urgencia`.

Para J1–J4, usar `EMOLUMENTOS-CUSTOS-ESTRUTURA.csv`, `EMOLUMENTOS-CUSTOS-MAPA-COTEJO.csv` e `EMOLUMENTOS-CUSTOS-REVISAO.json`. Build 137/137. No Playwright, indicar o pilar, três guias e o artigo de perguntas finais. Capturas em `/workspace/shared/downloads/viannalegal-emolumentos`.

Para J5–J10 e A8, usar `PRAZOS-TRANSICAO-ESTRUTURA.csv`, `PRAZOS-TRANSICAO-MAPA-COTEJO.csv` e `PRAZOS-TRANSICAO-REVISAO.json`. Build 139/139. No Playwright, indicar os seis destinos do relatório e a rota de atribuição e aquisição. Capturas em `/workspace/shared/downloads/viannalegal-transicao`.

Para K1–K5, usar `INDEFERIMENTOS-OPOSICAO-ESTRUTURA.csv`, `INDEFERIMENTOS-OPOSICAO-MAPA-COTEJO.csv` e `INDEFERIMENTOS-OPOSICAO-REVISAO.json`. Build 143/143. No Playwright, indicar os cinco destinos e E7. Capturas em `/workspace/shared/downloads/viannalegal-indeferimentos`.

Para K6–K10, usar `PERDA-SUSPENSAO-ESTRUTURA.csv`, `PERDA-SUSPENSAO-MAPA-COTEJO.csv` e `PERDA-SUSPENSAO-REVISAO.json`. Build 148/148. No Playwright, indicar os cinco destinos e os guias de reaquisição, nulidade e antecedentes. Capturas em `/workspace/shared/downloads/viannalegal-perda-suspensao`.

Para L6–L10, usar `DIREITOS-CIDADAO-ESTRUTURA.csv`, `DIREITOS-CIDADAO-MAPA-COTEJO.csv` e `DIREITOS-CIDADAO-REVISAO.json`. Build 157/157. O Playwright cobre as cinco rotas e A12. Capturas em `/workspace/shared/downloads/viannalegal-direitos-cidadao`.

Para repetir N1, N3 e O5, usar os três arquivos com prefixo `REPRESENTACAO-ORDEM` na porta estrita. No Playwright, passar `--rota` para `/blog/como-escolher-um-advogado-de-cidadania-portuguesa`, `/blog/onde-pedir-nacionalidade-portuguesa` e `/blog/pedido-online-nacionalidade-portuguesa-advogado`.
