# Revisão visual após o PR 225

Base ad89d89 em main. Branch design/revisao-pdf-pos-225. Revisão das quatro páginas do PDF V4 no computador e no telemóvel. A comparação usa a main após o PR 225 para isolar as mudanças desta proposta.

## Implementado

- Início com acesso direto destacado ao quiz, etapas alinhadas e guias horizontais no telemóvel.
- Perfil com leitura em duas colunas no computador, datas alinhadas e fundo mais claro sob a citação no telemóvel.
- Biblioteca com cinco temas na mesma fila em ecrãs largos e linhas de acesso no telemóvel.
- Quiz com ícones nas escolhas iniciais e botão Voltar apenas a partir da segunda pergunta.
- Navegação de rodapé em duas colunas. Sem alterações aos ficheiros de conteúdo ou às regras.

## Validação local em modo de pré-visualização

- TypeScript e build Next concluídos. Avisos de Fast Refresh e deteção da raiz do projeto.
- Verificador pós-225 aprovado. Comparação de 157 HTML sem diferenças nos textos principais, artigos, dados estruturados e metadados verificados.
- Chromium em 15 rotas nas larguras 320, 375, 390, 430, 768, 1024 e 1440. WebKit em sete rotas. Axe em sete páginas a 390 e 1440 sem violações detetadas nos testes.
- Menu, filtro, pesquisa, calculadora, formulário simulado, índice e 22 desfechos do quiz conferidos com os dados atuais.
- Em 390 × 844, com o aviso de cookies, o contacto no início e no perfil e as duas escolhas iniciais do quiz continuam visíveis nos dois motores.

## Entrega e próxima ação

Comparativo ViannaLegal-revisao-PDF.pdf e capturas completas de 1366 e 390 px entregues no chat. Revisão pelo proprietário no PR em rascunho. Sem integração na main. Antes da publicação, substituir a imagem provisória tratada por IA pela fotografia original autorizada e voltar a validar o enquadramento.
