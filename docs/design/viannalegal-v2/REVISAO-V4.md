# Revisão visual paralela da ViannaLegal

Base de comparação em design/chatgpt-visual-v3, commit 77a51a6189b4ed696ac65067c50724edfc10dc99. O destino do PR é esta branch visual. A experiência não incorpora alterações posteriores de main. Manter em rascunho até aprovação.

## Blocos independentes para revisão

- 11fe403 integra o WhatsApp no cabeçalho móvel e conserva a ação de avaliação do desktop.
- 1810499 adapta o retrato real e as credenciais e distingue filhos de netos.
- 922b464 distribui os cinco temas da biblioteca, melhora o índice e recupera imagens dos serviços.
- a5d30fc reorganiza o quiz, os campos de contacto e os resultados da calculadora.
- be47d70 afina os recortes, o fundo do quiz e os rótulos da calculadora. Aplicar após os blocos correspondentes.

## Validação

Foram revistos os 11 materiais de referência V2 e comparadas capturas de 15 páginas em 390, 768 e 1440 px. O texto prevalece quando difere do mockup. Os ficheiros em next-app/content e next-app/lib não mudaram. Para verificar, executar `git diff --exit-code 77a51a6 HEAD -- next-app/content next-app/lib`.

Build Next de produção concluído, com avisos de Fast Refresh e de múltiplos lockfiles. Na primeira ronda, 105 combinações de página e largura em Chromium, 7 percursos WebKit com perfil iPhone 13, 12 verificações axe e comparação de 157 HTML, sem divergências protegidas. O envio do formulário foi simulado.

Os resultados da repetição após os ajustes, o endereço do preview e quaisquer limitações ficam no corpo do PR. A entrega inclui os pares completos em antes/ e depois/ e os relatórios em testes/. A próxima ação é rever os pares, em especial o retrato e a ordem do quiz no telemóvel. Não publicar nem integrar automaticamente.

## Refinamentos a partir de 5e21d8b

- ab34ffb usa o JPEG original da Kathia no perfil e na abertura. O contorno SVG acompanha a fotografia de 800 × 873. Se mudar a fotografia, substituir ou remover a máscara. O contacto utiliza a versão WebP original em dimensão reduzida.
- 356bab4 acrescenta o índice lateral em ecrãs largos, a barra de progresso em navegadores com suporte a scroll timeline e atalhos de navegação depois do resultado. O índice continua a usar details e ligações HTML sem JavaScript.
- cbc3c8d melhora o contraste do botão de WhatsApp, a identificação dos campos do quiz e os alinhamentos.

Validação contra a V4 anterior com 157 ficheiros de conteúdo e lógica verificados por SHA-256 e 157 páginas HTML sem divergência no conteúdo protegido. Os títulos e descrições dos 22 resultados foram comparados com os dados do quiz em Chromium a 320 px. Build e TypeScript concluídos. A revisão não altera os textos jurídicos nem cria outra identidade ou pose fotográfica. Capturas completas, comparação e relatórios entregues no chat. Próximo passo após a revisão do proprietário é escolher os blocos a conservar e validar contra a versão editorial que for usada na integração. Manter o PR #225 em rascunho.

## Retrato provisório e biblioteca

- da4ea16 apresenta a versão tratada do print exclusivamente em /quem-somos quando VERCEL_ENV é preview. A legenda identifica o tratamento por IA. Há diferenças no sorriso, no cabelo e nas mãos. A imagem serve para avaliar o enquadramento. Antes de promover o trabalho, substituir o estudo por uma fotografia original ou retirar este commit. O build de produção foi verificado com a fotografia real anterior.
- 68f0e72 liga o nome da autora ao perfil, inclui o guia principal nas buscas e permite refinar ou limpar a pesquisa na lista. O histórico do navegador guarda o termo na entrada da biblioteca para o regresso após abrir um resultado. A ordenação dá prioridade a palavras inteiras no título durante a pesquisa.
- Conferidos em 390 e 1440 px os percursos artigo → perfil e pesquisa por “guia completo” → leitura → voltar → refinar para “netos” → limpar. As provas e o relatório de validação acompanham a entrega. O PR continua em rascunho e não altera main.

## Fecho autorizado em 12/12/2026

A instrução de manter o rascunho foi substituída pela aprovação expressa do squash na main de trabalho. Base f48a9cd, com #226 e #227. Não promover nem mudar DNS. Antes da publicação, substituir a imagem provisória do perfil pela fotografia original aprovada e retirar o estudo e a legenda. A versão de produção mantém a fotografia real anterior.

A única diferença em content e lib é o bloco de registos antigos autorizado em documentos.mdx. Verificador aprovado, TypeScript e builds de prévia e produção concluídos. Comparação de 157 HTML com a base, FAQ de 123 páginas (449 pares), testes de navegação, 105 combinações de página e largura, 14 verificações axe e WebKit. Confirmado o CTA em 390 × 844 inclusive com o aviso de cookies aberto. Capturas e provas na entrega ao proprietário.
