# C04.06 · Certidões e cadeia documental

Base de desenvolvimento: `48f636e`, com o #126 integrado. Mantidas as quatro rotas da biblioteca. O pilar A6 responde à lista por modalidade. Os quatro artigos abaixo respondem a decisões sobre os registos de uma cadeia familiar.

| Peça | Destino | Antes | Depois | Meta | Ganho validado |
|---|---|---:|---:|---:|---|
| H8 | [Localizar e pedir certidões portuguesas](../../next-app/content/blog/como-buscar-certidoes-portuguesas-portugal.mdx) | 1.400 | 2.871 | 2.500 | Ficha para o arquivo, custódia por livro, Civil Online, formato para uso no Brasil e distinção entre imagem e certidão. |
| H10 | [Corrigir erros em certidões](../../next-app/content/blog/como-corrigir-erros-em-certidoes-para-cidadania-portuguesa.mdx) | 534 | 2.003 | 2.000 | Separa lapso na emissão, retificação por cartório e correção judicial. Mostra o destino português e as rubricas oficiais por ato. |
| C15 | [Montar e conferir a árvore familiar](../../next-app/content/blog/erros-comuns-na-arvore-genealogica-para-cidadania-portuguesa.mdx) | 478 | 2.211 | 2.200 | Modelo copiável por geração, duas formas de verificar cada elo e caso ilustrativo de nome por casamento. |
| H13 | [Recuperar documentos perdidos](../../next-app/content/blog/cidadania-portuguesa-para-quem-tem-documentos-perdidos.mdx) | 416 | 2.041 | 2.000 | Distingue perda do papel, busca negativa, restauração, suprimento e omissão. Orienta a prova e o próximo contacto. |
| | Total | 2.828 | 9.126 | 8.700 | |

Contagem do corpo editorial antes das fontes e do aviso, sem frontmatter, URLs ou linhas isoladas que apenas citam fontes. Inclui títulos, quadros, perguntas e texto das ligações. A métrica estrutural de `lacunas.py` inclui também sintaxe MDX e bibliografia.

## Comparação e decisão

Foram lidas cinco páginas da Cidadania e Visto. Os destinos próprios cruzam os temas G01–G09, N13, N15 e as perguntas internas sobre busca e identificação documental (Q012 e Q198). A [revisão por pergunta](PROVA-DOCUMENTAL-REVISAO.json) indica origem, resposta, fonte, condição e próximo passo. As alternativas consultadas foram os Registos/gov.pt, a coleção paroquial FamilySearch, a orientação judicial do TJSP e o Portal da Justiça na prova dos netos.

O veredito «sim, sim» refere-se à decisão editorial para a intenção atribuída a cada artigo entre as páginas comparadas. O teste confirmou os ganhos no HTML. Não houve exportação nova do Search Console para este lote. A medição de descoberta, citação por motores de resposta e conversão depende de dados da versão pública.

Continuam por aprofundar H11 (retificação em Portugal), H12 (divergências de nome e orientação prática) e C9/H21/H22 (cobertura especializada de pesquisa). As remissões atuais ajudam o leitor a continuar nas páginas existentes. A existência de uma secção de apoio não equivale à conclusão de outras peças e metas do Mestre. Questões de variantes, filiação e perda da nacionalidade mantêm o registo de validação existente.

## Reproduzir a verificação

Artefato `estrutura-csv` do workflow Cotejo, ID 15562910789. A avaliação usa o HTML das rotas estáticas e os trechos presentes em cada secção.

```bash
npm --prefix next-app run build
python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/PROVA-DOCUMENTAL-MAPA-COTEJO.csv \
  --revisao docs/planejamento/PROVA-DOCUMENTAL-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida resultado.md
```

Código 0. Foram validadas 42 perguntas provenientes do CSV e 5 pontos lidos no corpo do concorrente. Build 74/74 com aviso existente de ESLint ausente localmente. Playwright em computador e telemóvel verificou o carregamento das páginas, os títulos únicos, a largura dos quadros, as 28 perguntas frequentes visíveis idênticas ao FAQPage e o funcionamento dos destinos do lote. A inspeção encontrou quadros demasiado largos no telemóvel. A versão final usa duas colunas nos quadros de retificação, árvore e registos perdidos.
