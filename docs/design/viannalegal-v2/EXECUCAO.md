# ViannaLegal — ordem de execução visual V2

## Escopo
Reformulação exclusivamente visual, 70% editorial premium e 30% advocacia humanizada. Não alterar artigos, textos jurídicos, URLs, âncoras, SEO/AEO/GEO, metadados, dados estruturados, lógica de quiz/calculadoras, formulários ou integrações. Usar logótipo e retrato originais da Kathia; preservar a frase existente “A herança que nenhum inventário divide”. Mockups não são fonte de textos, credenciais, números, contactos ou taxas. Não usar rostos artificiais como advogada/clientes reais, nem ambientes gerados como escritório real. Sem azulejos como textura, emojis decorativos, brilho metálico, excesso de monumentos ou animações intrusivas.

## Materiais
O pacote ViannaLegal-entrega-visual-v2.zip deve ser anexado à sessão Claude e extraído em docs/design/viannalegal-v2/assets/ (preservar manifest.json, catálogo, referências, imagens, icons e manual). O pacote contém 13 imagens selecionadas em 39 variantes WebP, 16 SVG e 11 referências. **Os binários ainda não estão no Git nesta entrega textual; o executor deve importá-los e verificar o commit antes de iniciar.** Arquivar também os originais gerados, se disponibilizados, fora de public/. Não publicar imagens rejeitadas. Se o ZIP não estiver disponível, solicitar apenas esse ficheiro, não improvisar.

## Tokens
brand #0F2D23; secondary #1D493B; gold #C3A46A; gold-ink #795E2D; ivory #F4EFE5; paper #FAF8F4; ink #252B28; border #DDD6C9. Playfair Display 500–600 e Inter 400–600, já instaladas via Fontsource. H1 desktop 48–64px, mobile 34–40px; H2 32–40/26–30px; H3 24/22px; corpo editorial 18px (mobile 17–18), UI 16px; entrelinha 1.65–1.8. Contraste WCAG 2.2 AA. Container 1280px; leitura 720–760px; margens mobile 20px (decisão final), tablet 40px, desktop 48px; grelha 12 colunas, gap 24–32px; secções desktop 64–96px, mobile 40–56px. Espaçamento 4/8/12/16/24/32/48/64/96. Bordas 1px, raios 4–8px, sombras discretas. Botões >=44px, foco visível, estados hover/disabled/loading.

## Modelos
Home: cabeçalho limpo; hero verde com retrato original e frase existente; credenciais confirmadas; vias de cidadania, apresentação profissional, etapas, recursos e contacto final.
Perfil: retrato original, trajetória e credenciais existentes; CTA discreto.
Serviços: hero compacto, imagem editorial, navegação por secções, requisitos, documentos e etapas existentes.
Artigos: autoria real, metadados, índice sticky desktop/recolhível mobile, leitura 720–760px, tabelas com scroll local; preservar âncoras.
Biblioteca: pesquisa, categorias, destaques, grelha, contagens reais; sem newsletter não autorizada.
Quiz: pergunta por ecrã se compatível com fluxo existente, progresso real, opções grandes, resultado sem alterar lógica.
Calculadoras: duas colunas desktop, empilhadas mobile; preservar distinção entre taxas, despesas e honorários.
Contacto: canais oficiais, formulário existente, retrato real opcional; não inventar localização ou prazo de resposta.

## Execução
1. Trabalhar nesta branch independente, atualizar com main sem sobrescrever trabalho editorial. Inventariar rotas e componentes; capturar baseline. A estrutura confirmada em main usa Next 15.5.29, React 19, next-app/app/layout.tsx, globals.css, SiteHeader, SiteFooter, WhatsAppButton e CookieConsent. Consolidar CSS sobreposto, não empilhar overrides.
2. Importar e verificar os materiais. Usar next/image, sizes, dimensões explícitas, variantes 480/960/1600, prioridade só para LCP, lazy nas demais. SVG 32x32 stroke 1.5 currentColor, testar 16/24/32/48; aria-hidden decorativo, nome acessível em botões.
3. Implementar tokens e componentes compartilhados; home/perfil; serviços/artigos/biblioteca; ferramentas/contacto; mobile. Reutilizar lógica existente. Não alterar conteúdos jurídicos.
4. Testar 320/390/430/768/1024/1440px, teclado, menu, índice, formulários, safe-area, reduced-motion, sem scroll horizontal global, WhatsApp sem sobreposição. Executar build, typecheck e testes disponíveis; Playwright screenshots. Comparar com mockups sem copiar seus dados fictícios. Metas LCP <=2.5s, INP <=200ms, CLS <=0.1; distinguir medições de laboratório e campo.
5. Agrupar commits e PR para reduzir deploys Vercel. Trabalhar autonomamente até completar todas as páginas, corrigir falhas e entregar preview, screenshots, diff, testes e limitações. Não parar a cada página; solicitar intervenção apenas por bloqueio real. Não fazer merge em main nem publicar domínio principal antes da aprovação visual de Luiz/ChatGPT.
6. Registrar progresso e evidências em docs/design/viannalegal-v2/STATUS.md. Validar que conteúdos, URLs e funcionalidades permanecem intactos.

## Aceite
Fidelidade à direção aprovada, logótipo/retrato originais, consistência, acessibilidade, mobile sem sobreposição, desempenho medido, ausência de regressões. Mockups são referências e não pixel-perfect; validação final mobile deve ocorrer no navegador. Nenhuma compra de Higgsfield necessária.
