# Cotejo editorial A12 · 03/12/2026

**Veredito. Sim, recomendaria o guia revisto como referência para quem acabou de obter a nacionalidade e vai tratar os documentos a partir do Brasil.** O corpo tem **3.042 palavras**, perante a meta de **3.000**. O artigo de passaporte recebeu correções específicas e ficou fora da contagem do A12.

## Cobertura e decisões

| Intenção | Destino e ganho |
|---|---|
| O que fazer depois da aprovação | Checklist por passo já concluído, distinção entre decisão, registo e certidão, confira o assento antes do primeiro cartão. |
| Casamento, divórcio ou nome | Identificar se falta transcrever, se há que reconhecer uma decisão judicial ou se é preciso corrigir um registo. O texto indica que a ordem depende do ato e do posto. |
| Cartão, passaporte e viagem | Atendimento no Brasil, identificação exigida, diferença entre vaga e entrega, e condições da Polícia Federal para usar o passaporte da outra nacionalidade. |
| Permanecer no Brasil, mudar ou pedir para um filho | Recenseamento aos 17 a título provisório, regras fiscais distintas da nacionalidade e efeitos de origem ou aquisição conforme a cronologia do nascimento do filho. |

O cotejo cruzou A01, A02, A07 e A08 do lote 7 e Q023, Q166, Q167, Q203 e Q297 do Projeto-Mestre. Para os temas A03–A06, a intenção de emissão, validade e preço permanece na página de passaporte. Requisitos de renovação e perda aprofundados por posto continuam em aberto no lote 7.

### Diferenças verificadas

- Os dois roteiros da Cidadania e Visto explicam a ordem dos documentos. A versão revista organiza a decisão por ato e evita usar os primeiros 30 dias como prazo uniforme. Acrescenta duas respostas verificáveis: o código eletrónico tem validade distinta da permanência do registo e a Polícia Federal prevê condições para sair e regressar ao Brasil com outro passaporte. [Guia geral](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Guia dos primeiros 30 dias](https://www.cidadaniaevisto.com.br/blog/cidadania-portuguesa-aprovada-primeiros-passos)
- O [Studio Cidadania](https://www.studiocidadania.com/blog/cidadania-portuguesa-aprovada-primeiros-30-dias-passo-a-passo) também fornece uma sequência prática. Entre as diferenças, atribui dez anos de validade ao passaporte dos maiores de 25 anos. O [art. 24.º do regime consolidado](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2000-34461675) estabelece cinco anos para o passaporte comum. A antiga regra de dois anos para menores de quatro anos foi revogada em 2018. A página especializada usa a norma vigente e separa as tarifas de passaporte das do Cartão de Cidadão.
- No artigo de passaporte, a FAQ sobre entrada no Brasil foi alinhada com a [Polícia Federal](https://www.gov.br/pf/pt-br/assuntos/passaporte/ajuda/duvidas_/inicio/inicio-brasileiro-com-dupla-nacionalidade-pode). As tarifas mantidas foram ligadas à [Justiça](https://justica.gov.pt/Registos/Identificacao/Passaporte-eletronico) e à [Portaria n.º 291/2017](https://diariodarepublica.pt/dr/legislacao-consolidada/portaria/2017-213815042-213864176). A portaria distingue o preço do cartão pelo prazo de validade e modalidade de entrega.
- O guia preserva a decisão registada na dúvida 68 sobre a residência e a nacionalidade. O estado civil, a morada fiscal e a inscrição consular têm verificações próprias. Os direitos fora da UE dependem do país e do itinerário.

## Validação

Base `52da0b0` da `main`, com #123 integrado. CSV do artefacto `15562910789`. **Código 0**, relativo a 15 perguntas extraídas e dois pontos adicionais. As perguntas foram conferidas no HTML e podem ser auditadas no [registo por pergunta](A12-REVISAO.json). O build gerou 74/74 páginas, com o aviso existente de ESLint ausente.

```bash
npm --prefix next-app run build
TZ=Europe/Lisbon python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/A12-MAPA-COTEJO.csv \
  --revisao docs/planejamento/A12-REVISAO.json \
  --html-dir next-app/.next/server/app \
  --maximo 0 --saida relatorio.md
```

Playwright em computador e telemóvel. Duas páginas HTTP 200, 12 perguntas visíveis correspondentes ao FAQPage, ligações recíprocas entre guia e passaporte e verificação dos quadros. As citações efetivas por IA ficam por medir após a publicação.
