# STATUS — viannalegal-site

> Última atualização: 02/01/2027.
> Índice **deste repositório**. Ecossistema: `network-agents-setup/docs/STATUS-ECOSSISTEMA.md`.

## Identidade

| Campo | Valor |
|-------|--------|
| **Repo** | `souzalrns/viannalegal-site` |
| **Camada** | `product` (público) |
| **Papel** | Site cidadania portuguesa para brasileiros (Kathia Vianna) |
| **Deploy** | https://viannalegal.com.br |
| **Agente** | `viannalegal` em `agent-network-mcp` |

## Estado real

| Peça | Estado |
|------|--------|
| Site novo (`next-app/`, Next.js 16) | **Em produção em viannalegal.com.br desde 02/01/2027** (projeto Vercel `viannalegal-site-ht7m`) |
| Site antigo (raiz, Vite) | Guardado, fora do domínio: https://viannalegal-site.vercel.app (projeto Vercel `viannalegal-site`). **Não apagar** (ordem do Luiz, 02/01/2027) |
| Sitemap 156 URLs, GA4 só com consentimento, Search Console | Ativo |
| Quiz elegibilidade + contacto Web3Forms | Ativo |
| Conteúdo Lei Orgânica 1/2026 | Atualizado |
| Voltar atrás | Vercel, projeto `viannalegal-site`, Settings, Domains: juntar `viannalegal.com.br` e `www` e confirmar «Move» |

## Como retomar

1. Este STATUS + README
2. Conteúdo jurídico final: validação da Kathia
3. Agente técnico: `viannalegal` no MCP

## Changelog

| Data | Nota |
|------|------|
| 19/08/2026 | STATUS inicial |
| 02/01/2027 | **Corte do domínio feito**, por ordem do Luiz. `viannalegal.com.br` no projeto do site novo; `www` com 308 para o principal. Antes: textos do DL 234/2026 passados para «em vigor» (PR #261) e varredura completa. Site antigo guardado, não apagar. |
| 26/12/2026 | Decreto-Lei n.º 234/2026 (Regulamento da Nacionalidade, em vigor a 01/01/2027) aplicado no site novo: página da regulamentação reescrita e restantes páginas atualizadas. Dúvidas 127, 128, 130, 131 e 135 fechadas. Retoma: vigiar as portarias das provas. |
| 14/12/2026 | Decisão do Luiz: robots.txt mantém TODOS os crawlers permitidos, incluindo os de treino (GPTBot, Google-Extended), para o conteúdo ser conhecido e citado por IAs. Reversível (2 linhas). Não voltar a levantar. Também em 14/12: H1 da home com «nacionalidade portuguesa»; retirada a promessa de resposta em 24 horas e a frase da fila do IRN; FAQ no frontmatter de 6 artigos; 301 cobrem os 100 endereços do sitemap antigo (17 fixas + 83 artigos). Regulamento promulgado a 13/12, ainda sem publicação no DR (conferido a 14/12). |
| 30/11/2026 (9) | PDF do checklist refeito (1 página, guia de apoio sem valor vinculativo e sem atribuir prática ao escritório, sem RG<10 anos, sem A2, sem «1.200 casos» nem número da cédula) em `public/` e `next-app/public/`. Retoma: Kathia confirmar a transcrição do casamento (parte da dúvida 79). |
| 30/11/2026 (8) | Respostas da 2.ª parte da Kathia aplicadas: RG<10 anos NÃO confirmado (não entra; contraria o que o Luiz disse antes); certidão reprográfica+digitada = prática do escritório; antecedentes 3 meses = orientação formal do IRN (página de validade ajustada); procuração a advogado sem reconhecimento (já no site); A2 não se aplica a brasileiros. Dúvidas 78 e 81 resolvidas, 79 parcial. Retoma: refazer o PDF do checklist (sem RG<10 anos nem A2). |
| 30/11/2026 (7) | Respostas da Kathia ao formulário aplicadas: protocolo (comprovativo de entrega), tradução (quem pode certificar, fonte AIMA), filhos de estrangeiros nascidos em Portugal (isenção por prática dela), 75 anos sem prometer deferimento; dúvidas 9 e 69 fechadas; dúvida 82 (ano de inscrição em Portugal: 2016 ou 2017; 20 ou 24 anos). |
| 30/11/2026 (6) | Auditoria Search Console (61 páginas, 70 consultas): 301 do PDF do checklist e do protocolo antigo corrigidos; secção «Em qualquer cidade do Brasil» em «Quem mora no Brasil» (sem página própria de Curitiba); registo de validação com a Kathia (RG < 10 anos e certidão reprográfica + digitada = orientação interna do IRN, validada por ela) em DUVIDAS.md e CLAUDE.md; dúvidas 78 a 81. Retoma: refazer o PDF do checklist a partir de /documentos. |
| 30/11/2026 (5) | Página «Prazo de validade dos documentos» restaurada no mesmo endereço (o 301 para /documentos saiu), com os prazos antigos (12 meses certidões BR, 3 meses criminal, 6 meses nascimento PT) rotulados como prática da Kathia e separados do que a fonte oficial diz; decisão do Luiz porque a página aparece no Google para essa busca. Falta a Kathia confirmar os prazos no formulário. |
| 30/11/2026 (4) | Resíduos da análise do Manus corrigidos: validades de 12 e 6-12 meses e lista de provas de vínculo em `vias-data.ts`, «conhece o IRN por dentro / antecipa os problemas» na home e em Quem somos, e os 690.480 pendentes atribuídos ao Ministério da Justiça (via Público) e não ao IRN. Retoma: tradução certificada (dúvida 56), passaporte e Cartão de Cidadão (dúvida 16) e redação anterior da lei pela LO 1/2024 (dúvida 33), só depois de conferidos nas páginas oficiais do IRN e do Portal da Justiça. |
| 30/11/2026 (3) | As 5 páginas de texto antigo que faltavam reescritas só com fontes (dupla nacionalidade, viver entre Brasil e Portugal, avô que perdeu a nacionalidade, pedir no Brasil ou em Portugal, Macau/Goa; dúvidas 75 a 77). As 9 estão concluídas. Retoma: páginas de via (`vias-data.ts`), comerciais, metodologia, `llms-full.txt`, RSS. |
| 30/11/2026 (2) | 4 das 9 páginas de texto antigo reescritas só com fontes (pai falecido, imóveis, lista de documentos, quem mora em Portugal; dúvidas 73 e 74). Retoma: imóveis feitas; faltam viver entre Brasil e Portugal, dupla nacionalidade não portuguesa, Macau/Goa, avô que perdeu a nacionalidade, pedir no Brasil ou em Portugal. |
| 30/11/2026 | Decisões sobre as dúvidas (cruzamento de três respostas com docs/fontes): 37 dúvidas fechadas em DUVIDAS.md, «800 casos / 20 anos» e «análise gratuita» retirados do site, prazo de regulamentação (16/08/2026) nas páginas, art. 17.º (presença pessoal no consulado) em «Quem mora no Brasil». Retoma: PDF da deliberação de urgência de 20/05/2026 (não localizado), Decreto-Lei 218/2026 a conferir, 9 páginas de texto antigo. |
| 29/11/2026 | Lote 1 de ALTERAR (19, 20, 17, 35) reescrito; lote 2 (18, 40, 44, 45) feito; lote 3 (14, 15, 16, 38, 32) feito, com redirects 301 corrigidos e pilar de prazos emendado (dúvidas 62 a 66); pilares Vantagens (9) e Depois da aprovação (10) feitos (dúvidas 67 e 68); guia-mestre (1) feito (dúvida 69): todas as 50 páginas do plano ALTERAR estão feitas; P0 técnico da auditoria SEO/AEO/GEO feito (30/11/2026): taxas de «Quanto custa», redirects, llms.txt gerado no build, FAQ sem duplicar, breadcrumbs, sitemap com lastmod (dúvidas 70 a 72). Retoma: dúvidas abertas com a Kathia, PDFs em docs/fontes, reescrever as 9 páginas de texto antigo e aprofundar páginas comerciais; `public/llms.txt` da raiz (Vite) só muda no corte para o Next. Página "Quem mora no Brasil" reescrita (passo 3). Retoma: passo 4, Vantagens e Depois da aprovação (dúvida 16). Para fechar o passo 3: PDF oficial da LO 1/2026 (dúvida 22), taxas RERN/IRN (23), tabela de consulados e emolumentos de apostila (15) |

## Novo site Next.js (retoma em 29/11/2026)

Trabalho em `next-app/` (SSG). Prazos numa fonte única: `next-app/content/prazos-data.ts` (marcadores `{{prazo:chave}}`). Dúvidas pendentes: `docs/DUVIDAS.md`.

**Feito e na main:** Lei Orgânica 1/2026, cônjuges e união de facto, netos, filhos, naturalização, Lei da Nacionalidade anotada (PR #39), tabela única de prazos, taxas do hub conforme RERN, prazo de netos único (PR #40).

**Regras de trabalho com o Luiz:** PRs sempre prontos para revisão, nunca rascunho; o Luiz faz o merge; incluir o link do PR em toda mensagem; não escrever além do limite de qualidade, parar e deixar a retoma escrita; só texto com fonte oficial verificada, o resto vai para `docs/DUVIDAS.md`.

**Regras de redação combinadas com o Luiz (29/11/2026):**
- A Kathia atua sozinha. Não escrever "escritório", "advogados" nem "assessoria" a atribuir prazos ou resultados; informar só o prazo.
- Taxa oficial (IRN/RERN) não é honorários: pode constar, com fonte (https://irn.justica.gov.pt/Custos-dos-servicos, RERN) e rótulo "Taxa oficial". Tabela de honorários não pode.
- Texto de lei só copiado dos PDFs oficiais (LO 1/2026 com Retificação 17/2026/1); nunca de memória.
- Prazos só pela tabela única (`prazos-data.ts`); nunca escrever o número à mão.

**ORDEM DECIDIDA PELO LUIZ (29/11/2026):** a prioridade agora é **escrever páginas novas**, uma de cada vez, a começar pelo passo 3. Não gastar a sessão a auditar páginas existentes; só corrigir um erro óbvio quando aparecer. O que não tiver fonte oficial verificada vai para `docs/DUVIDAS.md` e não para o texto. Parar no limite de qualidade e deixar a retoma escrita aqui.

**Próximos passos (um de cada vez):**
1. Prazos e fila: FEITO (PR de 29/11/2026, números sem fonte retirados; dúvida 21).
2. Documentos: FEITO (29/11/2026). Fonte oficial não dá validades; só lista de documentos (dúvida 14).
3. Quem mora no Brasil: FEITO (29/11/2026). Página reescrita só com fontes oficiais: canais de pedido, procuração, rede consular (sem tabela de estados), apostila pelos cartórios (sem valores). Completada em 29/11/2026 com artigos e anos de residência (copiados dos PDFs) e taxas do RERN. Pendências: dúvidas 15 (consulados por estado, emolumentos de apostila), 24 a 28.
4. Vantagens e Depois da aprovação (passaporte, CC, nome; dúvida 16).
5. Páginas próprias, definições e novas, segundo `LISTA-FINAL-PAGINAS.md` (50 páginas no total). Bisnetos: FEITO (29/11/2026, art. 6.º n.º 8, reescrito pela lei, dúvidas 29 a 31). Pedidos pendentes a 19/05/2026 (art. 7.º n.º 2): FEITO (29/11/2026, para validação da Kathia, dúvidas 32 a 35). Vínculo efetivo: FEITO (29/11/2026, reescrito só pela lei, dúvidas 36 e 37). Filhos nascidos em PT: FEITO (29/11/2026, arts. 1.º n.º 1 e) f) g), 6.º n.º 2 e 15.º; dúvidas 38 e 39). Adotados: FEITO (29/11/2026, art. 5.º, 29.º, 9.º, 10.º, 22.º, RERN 2.2; dúvidas 40 e 41). Urgência no IRN: FEITO (29/11/2026, só com a deliberação IRN de 2022/2023; a de 20/05/2026 por conferir, dúvidas 42 a 45). PONTO DE RETOMA (29/11/2026): a abertura de PDFs do IRN pelo WebFetch ficou bloqueada (pedido de aprovação sem resposta); para as páginas seguintes, pedir ao Luiz os PDFs oficiais em docs/fontes ou confirmar o acesso antes de começar. Regulamentação, Inscrição × transcrição e Protocolo antes de 19/05: FEITO (29/11/2026, texto definitivo; dúvidas 46 a 50; aviso da deliberação de 2026 retirado da página de urgência, dúvida 42). As 4 páginas novas estão escritas. Lote 2 (ALTERAR): Filhos de pais separados e Filhos nascidos fora do casamento FEITO (29/11/2026, dúvidas 51 e 52); Lote 1 de ALTERAR FEITO (29/11/2026): Corrigir erros em certidões (19), Documentos perdidos (20), Certidão criminal (17), Tradução juramentada (35), só com lei, RERN, Portal da Justiça e minutas do IRN; dúvidas 53 a 57. Lote 2 FEITO (29/11/2026): Passaporte (18), Entrevista no IRN (40), Digital ou físico (44), Erros na árvore (45); dúvidas 58 a 61. PONTO DE RETOMA: lote 3 = Processo parado (14), Acompanhar processo (15), Certidões em Portugal (16), Consulados (38), Benefícios fiscais (32); depois pilares (9, 10 e por último 1). Regra do Luiz (29/11/2026): escrever sem avisos «a confirmar» na página; dúvidas só em DUVIDAS.md; PRs em lote de 3 a 4 páginas. Depois pilares (vantagens, depois da aprovação, guia-mestre por último) e ALTERAR.
6. Antes da produção: rever CTAs e casos nas páginas antigas (dúvida 18), teste de intrusão por empresa externa (dúvida 19), domínio, GA4, sitemap e reindexação (dúvida 20).
