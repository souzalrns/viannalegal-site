# ViannaLegal — Manual técnico de design v1

## Escopo e direção
Reformulação exclusivamente visual: 70% editorial premium, 30% advocacia humanizada. Preservar textos, URLs, lógica, metadados e dados estruturados. Não substituir o logótipo nem retratos reais por imagens geradas. Mockups são referências de composição, nunca fontes de dados ou textos. Sem azulejos como textura, emojis decorativos, brilho metálico ou animações intrusivas.

## Tokens
| Token | Valor | Uso |
|---|---|---|
| brand | #0F2D23 | cabeçalhos, rodapé, títulos |
| brand-secondary | #1D493B | superfícies secundárias |
| gold | #C3A46A | botões com texto verde, detalhes |
| gold-ink | #795E2D | texto sobre fundo claro |
| ivory | #F4EFE5 | secções alternadas |
| paper | #FAF8F4 | fundo principal |
| ink | #252B28 | corpo |
| border | #DDD6C9 | divisórias |

Tipografia: Playfair Display 500–600 para títulos; Inter 400–600 para corpo e UI. Carregar fontes localmente via next/font quando disponíveis. H1 desktop 48–64px, mobile 34–40px; H2 32–40/26–30px; H3 24/22px; corpo 18px editorial, 16px UI; entrelinha 1.65–1.8 editorial. Evitar texto dourado claro sobre marfim. Validar contraste WCAG 2.2 AA.

## Layout
Container máximo 1280px; coluna editorial 720–760px; margens 24px mobile, 40px tablet, 48px desktop. Grelha desktop 12 colunas, gap 24–32px. Secções 64–96px desktop, 40–56px mobile. Escala de espaçamento 4/8/12/16/24/32/48/64/96. Bordas 1px, raios 4–8px, sombras discretas. Sem carrosséis automáticos. Botões altura mínima 44px, foco visível, estados hover/disabled/loading; não depender só da cor.

## Modelos
- Home: cabeçalho limpo; hero verde com retrato original e frase existente; faixa de credenciais confirmadas; vias de cidadania em grelha; apresentação profissional; etapas; recursos; contacto final. Alternar marfim e branco, sem excesso de cartões.
- Perfil: retrato original em destaque, apresentação, trajetória e credenciais existentes; CTA discreto. Não inventar cronologia.
- Serviços: hero compacto com imagem editorial; navegação por secções; requisitos, documentos e etapas existentes; CTA contextual. Sem novas promessas.
- Artigos: título, autoria real e metadados; índice lateral sticky em desktop, expansível mobile; coluna de leitura; tabelas com scroll local; chamadas discretas. Preservar âncoras e conteúdo.
- Biblioteca: pesquisa, categorias, destaques e grelha responsiva; contagens reais. Não adicionar newsletter sem autorização.
- Quiz: pergunta por ecrã se compatível com fluxo existente; progresso real, opções grandes, navegação e resultado; não alterar lógica.
- Calculadoras: formulário e resultado em duas colunas desktop, empilhados mobile; manter distinção existente entre taxas, despesas e honorários.
- Contacto: canais oficiais, formulário existente, retrato real opcional; não inventar localização, horários ou prazo de resposta.

## Mobile
320–767px: uma coluna, menu compacto acessível, hero com texto antes do retrato, CTA sem ocultar conteúdo; cartões empilhados ou duas colunas quando legíveis; índice recolhível; sem scroll horizontal global. 768–1023px: tablet, duas colunas quando adequado. >=1024px: desktop. Testar 320, 390, 430, 768, 1024, 1440px. Respeitar safe-area e prefers-reduced-motion.

## Imagens e ícones
Usar next/image com sizes, dimensões explícitas e WebP/AVIF; prioridade apenas para imagem LCP; lazy nas restantes. Variantes 480/960/1600px. Imagens geradas são ilustrações, nunca instalações, clientes ou advogada reais. Não usar documentos fictícios como modelos oficiais. Ícones SVG 32x32, stroke 1.5, currentColor; validar a 16/24/32/48px. Ícones decorativos aria-hidden; botões só com ícone exigem nome acessível.

## Implementação e aceite
1. Inventariar componentes e rotas reais; criar branch visual independente; capturar baseline.
2. Implementar tokens e componentes compartilhados (Header, Footer, Button, Section, Card, Icon, ArticleShell, ServiceShell), adaptando nomes à arquitetura real.
3. Implementar home e perfil; depois serviços, artigos, biblioteca e ferramentas; finalizar mobile.
4. Executar build, lint, typecheck e testes existentes; Playwright com screenshots nas larguras indicadas, navegação teclado, formulários, menu e índice.
5. Comparar screenshots com referências; verificar ausência de regressão em conteúdo, links, metadados, acessibilidade e desempenho. Metas de campo: LCP <=2.5s, INP <=200ms, CLS <=0.1 (não alegar resultados sem medir).
6. Entregar preview, screenshots, lista de ficheiros alterados, resultados e limitações. Não publicar nem fazer merge definitivo sem aprovação visual.

## Pendências explícitas
Retrato e logótipo originais devem ser recuperados do projeto. Banco fotográfico requer seleção final; mockups não são layouts pixel-perfect. Ícones v1 ainda exigem teste em tamanho reduzido. Este manual não foi confrontado com o código atual; nomes de componentes e breakpoints são especificações propostas, não descrição do repositório. Nenhuma alteração foi feita no GitHub.
