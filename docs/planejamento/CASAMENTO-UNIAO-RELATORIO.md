# C04.06 · Casamento e união de facto, E1–E6

Base `2d9daa2`, merge do #135. O lote amplia a rota editorial existente de casamento e união de facto e acrescenta cinco guias à Biblioteca Jurídica. As metas são as de cada intenção E1–E6 do blueprint.

| Código | Intenção principal | Palavras/meta | FAQ no HTML |
|---|---|---:|---:|
| E1 | [Elegibilidade e requisitos de aquisição](../../next-app/content/blog/cidadania-portuguesa-por-casamento-ou-uniao-de-facto.mdx) | 3.053/3.000 | 4 |
| E2 | [Contagem e prova da duração do casamento](../../next-app/content/blog/como-contar-tres-anos-casamento-nacionalidade-portuguesa.mdx) | 2.036/2.000 | 3 |
| E3 | [Reconhecimento judicial e etapas](../../next-app/content/blog/reconhecimento-judicial-uniao-de-facto-nacionalidade.mdx) | 2.505/2.500 | 2 |
| E4 | [Uso de escritura ou sentença brasileira](../../next-app/content/blog/uniao-estavel-brasileira-nacionalidade-portuguesa.mdx) | 1.832/1.800 | 3 |
| E5 | [Preparação e transcrição do casamento brasileiro](../../next-app/content/blog/como-transcrever-casamento-brasileiro-em-portugal.mdx) | 2.209/2.200 | 3 |
| E6 | [Documentos da nacionalidade por casamento](../../next-app/content/blog/documentos-nacionalidade-portuguesa-por-casamento.mdx) | 2.239/2.200 | 3 |
| Total | Seis rotas editoriais | 13.874/13.700 | 18 |

Corpo e títulos contam para a extensão. A contagem exclui front matter, perguntas provenientes apenas do front matter, avisos e âncoras externas de referência. Usa texto extraído do corpo Markdown com palavras compostas por hífen como uma unidade. A meta de 4.000 palavras do pilar A3 continua perante a sua própria expansão.

## Decisões «sim, sim»

A [revisão por pergunta](CASAMENTO-UNIAO-REVISAO.json) identificou 26 verificações, 28 exclusões de âmbito justificadas e zero falhas na porta estrita. Cada exclusão aponta a intenção que recebe a pergunta ou identifica a falta de evidência pública que impede generalização. A [extração estrutural](CASAMENTO-UNIAO-ESTRUTURA.csv) foi feita sobre as páginas públicas consultadas, sem conservar os parágrafos de terceiros. O [mapa](CASAMENTO-UNIAO-MAPA-COTEJO.csv) liga cada guia à referência principal.

| Código | SIM 1 · Superior para a intenção consultada | SIM 2 · Mais apto para referência e citação |
|---|---|---|
| E1 | Distingue entrada, condições do art. 3.º, n.º 4, e oposição com cenários de filhos comuns, duração e transição. | As condições são verificáveis por cenário, com fonte legal e indicação da prova que demonstra o facto. |
| E2 | Resolve a cronologia da celebração, transcrição e declaração e exemplifica como agir quando as datas estão próximas. | A retroação está ligada às disposições precisas do registo civil e do Código Civil. |
| E3 | Mostra como escolher a etapa, construir a cronologia e ler o dispositivo antes da declaração. | A prova da relação histórica e a declaração de manutenção têm funções, datas e fontes explícitas. |
| E4 | Permite identificar o título brasileiro e distinguir reconhecimento judicial, revisão e registo. | Cita a uniformização do STJ e explica como identificar a decisão num acórdão que também contém jurisprudência anterior. |
| E5 | Distingue atos, canais, assento anterior e documentos condicionais. A rota de serviço remete para a execução autónoma do procedimento. | O Código do Registo Civil sustenta a escolha do canal e a taxa do gov.pt está separada dos atos e despesas adicionais. |
| E6 | Associa cada documento ao seu objetivo, com dispensas por referência, antecedentes por país e sequência de preparação. | O checklist liga as peças à orientação aplicável e os cenários mostram como usar a informação. |

As referências editoriais complementares foram Atlantic Bridge e Exame Nacionalidade. A Cidadania e Visto trouxe checklists extensos, etapa judicial e perguntas de transcrição por canal. Atlantic Bridge acrescentou cenários de registo civil e Exame Nacionalidade contextualizou canais a partir do Brasil e a Base X. As questões sem fonte comparável para prazo do tribunal ficaram fora das estimativas. A decisão de recomendação dos artigos é editorial.

## Validação

- Build Next 99/99. Aviso de múltiplos lockfiles na deteção da raiz.
- Dez testes unitários de cotejo aprovados. Porta estrita `lacunas.py` com código 0 e seis decisões positivas.
- Playwright em computador e iPhone 13. Os seis artigos e a página de serviço de transcrição passaram nas verificações de HTTP, ligações internas, canónico, sitemap, metadados, JSON-LD, FAQ visível e largura. A rota de serviço tem três FAQs adicionais.
- A procuração, os prazos e as formalidades foram remetidos para as fontes e verificações de cada ato. A pendência E3-JUR-01 fica em [DUVIDAS.md](../DUVIDAS.md). A confirmação da dúvida 79 continua necessária para o prazo do PDF.

A reprodução e o próximo bloco constam de [CONTINUIDADE-EDITORIAL.md](../CONTINUIDADE-EDITORIAL.md).
