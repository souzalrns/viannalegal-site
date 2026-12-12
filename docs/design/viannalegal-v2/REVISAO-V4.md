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
