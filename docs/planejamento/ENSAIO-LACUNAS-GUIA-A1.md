# C03 / A1 · Ensaio do método de lacunas

Data: 02/12/2026. Guia Next na main 59873b5. Script original na branch editorial/metodo-cotejo-lacunas, commit e0c1c35. Entrada: estrutura.csv do artefato GitHub Actions 15562910789. A página de referência foi lida na íntegra na avaliação editorial anterior. A execução não alterou o artigo nem o script.

## Execução

```bash
python lacunas.py --csv estrutura.csv \
  --artigo como-tirar-cidadania-portuguesa.mdx \
  --url https://www.cidadaniaevisto.com.br/blog/como-conseguir-cidadania-portuguesa \
  --termos 'posso fazer sozinho;qual é o caminho mais rápido;quanto custa;União Europeia;certidão de nascimento do requerente;retificação;transcrição de casamento;Arquivo Distrital;Cartão de Cidadão' \
  --elementos 'checklist;calculadora;teste de elegibilidade;sumário;data de atualização;advogada' \
  --maximo 0 --saida relatorio.md
```

Código de saída 1. Resultado: 15 alertas contados (dois cabeçalhos, três ocorrências de fontes, quatro expressões e seis elementos). Cabeçalhos: 16 tratados, cinco citados, dois ausentes. Perguntas: seis tratadas, duas citadas, zero ausentes pela comparação lexical. Contagem do script: 5.519 palavras no MDX e 3.336 na extração concorrente, com métodos distintos. Datas nos dados: 01/12 e 25/09, respetivamente. A exportação Search Console arquivada traz dados por página, sem o CSV de consultas necessário para `--gsc`. A etapa de GSC fica por executar.

## Conferência editorial

| Item | Resultado |
|---|---|
| Pedido sem acompanhamento | Lacuna de resposta direta. O guia explica canais e contratação em secções diferentes. Consolidar a resposta com base no Portal da Justiça, distinguindo via, canal, interveniente e ato. |
| Via mais rápida | Cobertura parcial. O guia já ensina a comparar vias, mas pode responder diretamente a quem procura menor espera: começar pelas vias juridicamente aplicáveis, comparar quadro, modalidade e serviço e considerar a preparação. Fonte de espera: tabela já validada da ViannaLegal. |
| Custo e direitos na UE | Cobertura parcial no guia. Há orçamento e links de aprofundamento. Dar uma referência de custos validada e uma resposta breve sobre benefícios e condições, com RERN e Your Europe conforme o ponto. |
| Certidão do requerente e retificação | Correspondência literal falhou. O guia trata documentos, divergências e correção. A pergunta pendente é se o leitor consegue ver a lista inicial por via e saber em que ponto deve esclarecer uma divergência. |
| Quiz, índice, data e autoria | Presentes na página ou no template; o teste de texto marcou os quatro como ausentes. Verificar rota e alvo visível, markup e autoria apresentada. A visibilidade da credencial é uma avaliação editorial separada. |
| Checklist e calculadora | O PDF do checklist já existe no Next, mas falta um acesso claro no próprio guia. Não há calculadora estadual equivalente no guia. Tratar como oportunidade de produto, dependente de base por rubrica e vigência, sem substituir a resposta de custos. |
| Cabeçalhos de newsletter e relacionados | Componentes do portal entraram na extração. O Next já tem recursos relacionados e o guia não precisa de reproduzir uma newsletter para responder ao tema. |
| URLs oficiais | O índice do IRN aparece duas vezes porque as âncoras do link diferem. O comunicado do IRN é candidato apenas se sustentar um dado que realmente entrar no guia. Equivalência de fontes e links acionáveis devem ser avaliados à mão. |

## O que falta ao método antes de o tornar obrigatório

1. **Falhar com entrada incompleta.** Num teste de controlo, uma URL ausente do CSV produziu aviso e código 0 com `--maximo 0`. A execução deve falhar se a URL está ausente, se a extração falhou ou se nenhum par foi comparado. Se `--gsc` for solicitado, comprovar que as consultas válidas foram lidas.
2. **Validar resposta por pergunta.** O indicador «tratado» é lexical e compara com a união de todos os títulos; «citado» nem entra no total. Manter estados com secção de resposta, resposta direta ou delegada, fonte e decisão fundamentada. Separar lacunas de utilidade de alertas de redação literal.
3. **Testar elementos no HTML.** Quiz e checklist são destinos de navegação; índice, data, autor e FAQ são HTML ou dados estruturados. Guardar a posição e o destino de CTA e testar em desktop e telemóvel.
4. **Deduplicar e justificar com critérios.** Normalizar URLs antes de contar; separar corpo editorial de newsletter e relacionados. Passar a porta por itens aceites e verificados ou com justificação individual registada, preservando a saída bruta da triagem para rastreio.
5. **GSC com formato explícito.** O leitor atual presume consulta, impressões e posição nas primeiras três colunas; um CSV com cliques e CTR tem de ser mapeado pelo cabeçalho. As consultas que ele assinala não entram no total de falhas na versão ensaiada. Distinguir auditoria executada, dado indisponível e entrada inválida.
