# ViannaLegal · estado da implementação visual V3

Branch `design/chatgpt-visual-v3`. Referência editorial `0da5d35663fd3e30612b4f117a6847df56bf7ade`, que contém os PRs #208, #209 e #211. A integração na branch visual passou por `27fadab` e `e2569a1`. O ponto de partida visual foi `4fed8cc`, precedido por `c2d2c50` e `a952311`. A referência anterior é o PR #207 em `4c55b86`.

## Implementado

- Cabeçalho verde com o monograma existente, modalidades, pesquisa da biblioteca e contacto. Menu móvel com fecho por Escape, reposição do foco e tratamento de mudança para desktop.
- Home com o retrato real no hero, ações na primeira dobra móvel, credenciais, modalidades ilustradas, fases e recursos. Perfil com retrato ampliado, percurso profissional, conteúdos existentes e vias.
- Sete vias com hero ilustrado por tema e navegação pelas secções existentes. As páginas de documentos, prazos, legislação, privacidade e brasileiros no Brasil usam os mesmos elementos de apresentação e tipografia.
- Biblioteca por temas com contagens, pesquisa, filtro, guia ilustrado em destaque e ligações presentes no HTML inicial. Artigos longos ganharam índice e novos destinos quando necessário, preservando as âncoras publicadas.
- Quiz com pergunta próxima da abertura, progresso semântico e foco a acompanhar a navegação. Calculadora existente com dados e resultado em painéis próprios e atalho a partir da abertura da página de custos. Contacto com formulário, WhatsApp e composição específica por largura.
- Recuperados 13 conjuntos e 39 variantes WebP, 16 SVG, 11 referências e os originais históricos. Todos os tamanhos dos 39 ficheiros correspondem ao manifesto. Os WebP e SVG usados no portal são idênticos aos arquivados. O arquivo histórico contém os originais V3 e dois ZIP V1. Os ZIP V2 e V3 citados no briefing não apareceram nos caminhos do histórico Git consultado.

## Proteção editorial

A árvore dos ficheiros `next-app/content`, `next-app/lib`, `docs/planejamento` e `docs/CONTINUIDADE-EDITORIAL.md` tem SHA-256 `c5082777221a1f195c2907c4d9e2a0d3d4af807515d5bd7c044477deecfa2cde` na referência editorial e na branch visual. A verificação é reproduzível com `git ls-tree -r <ref> -- next-app/content next-app/lib docs/planejamento docs/CONTINUIDADE-EDITORIAL.md | sha256sum`. O diff desses caminhos está vazio.

O cotejo de 157 ficheiros HTML gerados conferiu artigos, respostas diretas, H1, títulos, descrições, canonicals, robots, JSON-LD, links no corpo dos artigos e IDs já publicados. As fórmulas, valores, dados do quiz e editoriais continuam na implementação existente. O formulário foi exercitado com resposta HTTP simulada para evitar envio de dados ao escritório.

## Validação e capturas

- Build Next.js, TypeScript, dez testes do cotejo editorial. O lint Vite da raiz também foi executado e acusa regras aplicadas a artefactos `.next` e problemas do código legado. A compilação Next.js passa com avisos da regra de Fast Refresh para exports oficiais do framework.
- Playwright Chromium em 320, 375, 390, 430, 768, 1024 e 1440 px. Matriz de 105 vistas e 156 URLs do sitemap. Fluxos cobertos incluem navegação por teclado, pesquisa e filtro, primeira etapa e resultado do quiz, cálculo e erro, validação e submissão simulada do formulário.
- WebKit 26.5 com perfil iPhone 13 em sete páginas e avanço da primeira pergunta do quiz.
- axe-core em seis páginas a 390 e 1440 px. A rodada após a correção do nome acessível da marca não indicou violações WCAG A/AA nos estados avaliados.
- Comparação com os mockups, o build do PR #207 e capturas de Cidadania e Visto, Nacionalidade Portuguesa e Atlantic Bridge. A Cidadania e Visto mostra duas ações claras e apresenta a consulta de elegibilidade cedo. A Nacionalidade Portuguesa divide a entrada por objetivo. A Atlantic Bridge dá prioridade ao contacto e remete os detalhes para secções posteriores. Na ViannaLegal, as ações, vias e ferramentas receberam posições próprias, e a leitura jurídica mantém largura controlada e índice.
- Capturas do Cloud em `/workspace/vianna-evidencias`, incluindo primeiras dobras, páginas completas, menus, resultado da calculadora e resultado do quiz. Os ficheiros de QA estão fora da árvore do projeto.
- Métricas do Lighthouse são laboratoriais. As medições da primeira rodada ficaram entre 89 e 95 em Performance, com LCP de 1,3 s e CLS de 0,02. INP de campo requer dados reais de utilização.

## Continuidade

Gerar o build com `cd next-app && npm ci && npm run build` e executar `npm run start -- --hostname 0.0.0.0 --port 3000`. Na revisão do [PR #212](https://github.com/souzalrns/viannalegal-site/pull/212), conferir o preview do commit proposto, o pacote de capturas e a eventual atualização de `main`. Se a base editorial avançar, voltar a integrar a base na branch visual e repetir o diff protegido e a auditoria HTML. A aprovação do proprietário antecede o merge e a publicação.

## Revisão de fidelidade ao mockup

O proprietário pediu a reprodução da composição de cada mockup, com o retrato real da Kathia como substituição da representação profissional. A revisão `a6a1689` recupera áreas puramente fotográficas dos mockups arquivados para a cidade na home, Belém nas vias, biblioteca, Coimbra no quiz, passaporte, contacto e capa do guia. Cabeçalhos, links, formulários, resultados e conteúdo permanecem HTML funcional. Porções gráficas com texto de maquete foram excluídas.

A base editorial foi avançada para `65d7032339d4fde12441505973735e7b149a05e5` (#213). O hash da árvore protegida nessa revisão é `36f1ab7a1c35b1eefa1218b737c788fa90c398bcc4f9d346418ab86637e1ea76`. O diff da árvore protegida está vazio. A área de custos utiliza a calculadora existente e os valores reais, mesmo onde a imagem de aprovação apresenta um exemplo de outra ferramenta. O contacto conserva os campos, canais e dados verificados.

## Home medida à largura do mockup

A página inicial foi revista à largura nativa de 1536 px da referência `01-home-hero.webp`. A faixa principal mede 511 px, o título volta a duas linhas, o retrato real sobrepõe-se à fotografia aprovada do Porto e a grelha tem seis cartões, com os dois destinos de filiação agrupados em Filhos. A adaptação móvel segue o cabeçalho claro e a fotografia em formato retangular da referência móvel. O texto jurídico, os links de destino existentes e o monograma real são preservados.

A base editorial desta revisão é `9a1778a1c97a69f9b45b5d1090a231685a85c36f` (#215). A árvore de conteúdos, bibliotecas e planeamento protegidos coincide com a base, com SHA-256 `17ded032b9bab50bb59451221c00208a5a3ad72cb39369083d0c3441c398ccdb`. As capturas e as medidas a 1536 px, 768 px e 390 px foram registadas no Cloud em `/workspace/vianna-home-referencia`.

## Acabamento da grelha de modalidades

O fundo e as superfícies dos cartões foram calibrados a partir de amostras do mockup `01-home-hero.webp`. O fundo usa marfim quente, os cartões são ligeiramente mais claros e a borda é bege. A grelha usa ícones SVG em ocre, desenhados segundo as formas aprovadas, títulos em Playfair Display 750 e descrições em Inter 400. Os dois destinos de filiação mantêm ligações independentes. Material de revisão no Cloud em `/workspace/vianna-vias`.

## Composição abaixo da grelha aprovada

A área de história, a sequência de etapas, a faixa verde, os recursos e o contacto da home foram cotejados com `01-home-completa.webp`. As imagens dos cartões e da faixa final são recortes ilustrativos desse mockup. Os textos jurídicos continuam em HTML e o bloco editorial completo permanece disponível após a faixa de contacto, antes do rodapé. O hero e a grelha já aprovados conservam os seus estilos.

A base editorial desta rodada é `47c7452800a20acc715cc191859dfae1b5ac0e27` (#218). A árvore protegida coincide com a base, com SHA-256 `d6dbfadc95f8fe44fe928a247cfa457355165e0934cbd669cd50401633e3edf9`. A comparação e as capturas das cinco secções em três larguras estão no Cloud em `/workspace/vianna-home-secoes`.

## Escala tipográfica e de ícones nas secções inferiores

Os títulos de etapas, credenciais, recursos e contacto passaram a escalas próprias, tomando como referência a hierarquia de `01-home-completa.webp`. O texto corrido e as ligações da história aumentaram de tamanho. As etapas e a faixa verde ganharam ícones maiores e os títulos dos cartões de recursos usam serifada em negrito com entrelinha compacta. O primeiro ecrã desktop, incluindo o hero e a grelha aprovada, manteve a mesma captura pixel a pixel. Comparação e capturas em `/workspace/vianna-home-tipografia`.

## Texto aprovado das secções inferiores

Os títulos, as descrições e as chamadas da história, do acompanhamento, das credenciais, dos recursos e do contacto seguem `01-home-completa.webp`, por autorização do proprietário. As quatro etapas do trabalho do escritório são apresentadas separadamente das quatro fases oficiais do pedido, que permanecem no bloco informativo. Os cartões de custos e prazos ligam às páginas atuais sem repetir o ano de 2025 da maquete. A experiência usa os 20 anos de advocacia publicados e conserva a referência de 10 anos dedicados à nacionalidade. Os caminhos editoriais protegidos permanecem intactos.

## Rodada conjunta das páginas internas

Perfil, serviços, biblioteca, guia, quiz, custos e contacto foram ajustados em conjunto. O cabeçalho interno ficou com a altura da referência, os painéis usam o marfim aprovado e os títulos e ícones aplicam a hierarquia já validada na home. A biblioteca ganhou filtro junto dos temas, os serviços apresentam primeiro o resumo e a linha do tempo, e o guia usa uma assinatura com a fotografia real. As regras do quiz, o cálculo, os campos do formulário, os textos jurídicos, os canonicals e os dados estruturados permanecem os mesmos.

A comparação e as capturas deste lote estão em `/workspace/vianna-lote-interno`. A validação inclui 105 combinações de página e largura, 156 URLs do sitemap e o cotejo de 157 ficheiros HTML com a base `47c7452`.

## Detalhes da comparação das páginas internas

O segundo cotejo detalhou o trilho e o quadro de acompanhamento no perfil, o painel de resumo nas vias, a barra de progresso e as orientações no quiz, os ícones da navegação e o subtotal na calculadora, e as três ações e o cabeçalho do formulário na página de contacto. Os textos jurídicos, campos operacionais, datas, fórmulas e condições continuam na implementação existente. Os dados exemplificativos dos mockups não integram a interface.

A prancha e as capturas deste cotejo foram guardadas em `/workspace/vianna-detalhes-internos`.

## Ícones com texto de apoio e trajetória profissional

A hierarquia de título em negrito e descrição regular foi aplicada aos atalhos de serviços, aos tópicos e ferramentas da biblioteca, às áreas de atuação e aos canais de contacto. A trajetória inclui o marco de 2004, início da carreira no Brasil, informado pelo proprietário. Os ícones e as descrições das etapas e da faixa verde da home ganharam escala. A grelha de modalidades que já estava aprovada conserva os seus estilos.
