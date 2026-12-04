# C04.06 · Transcrição, prazos, língua e expansão de A3

Base `fae33a0`, merge do #137. Três guias novos e expansão do pilar A3. A conciliação preserva o E5 para casamento celebrado no Brasil e o E12 para casamento celebrado noutro país ou com documentos de origens múltiplas.

| Código | Intenção principal | Palavras/meta |
|---|---|---:|
| E12 | [Transcrição de casamento celebrado fora do Brasil](../../next-app/content/blog/transcrever-casamento-celebrado-fora-do-brasil-portugal.mdx) | 1.628/1.600 |
| E13 | [Prazo da nacionalidade por casamento](../../next-app/content/blog/quanto-tempo-demora-nacionalidade-portuguesa-casamento.mdx) | 1.516/1.500 |
| E14 | [Prova de português na via de casamento](../../next-app/content/blog/prova-portugues-nacionalidade-por-casamento.mdx) | 1.214/1.200 |
| A3 | [Pilar de casamento e união de facto](../../next-app/content/blog/cidadania-portuguesa-por-casamento-ou-uniao-de-facto.mdx) | 4.006/4.000 |

Os três novos guias somam 4.358 palavras para 4.300 previstas. O pilar A3 reutiliza o E1 já validado, acrescenta roteiros e encaminha para as respostas especializadas. O método de contagem é o do [relatório E1–E6](CASAMENTO-UNIAO-RELATORIO.md).

## Cotejo e dois «sim»

A [revisão por pergunta](CONCLUSAO-CASAMENTO-REVISAO.json), a [extração estrutural](CONCLUSAO-CASAMENTO-ESTRUTURA.csv) e o [mapa](CONCLUSAO-CASAMENTO-MAPA-COTEJO.csv) preservam 14 verificações, 23 exclusões justificadas e zero falhas. A Cidadania e Visto é a referência principal em cada comparativo. Atlantic Bridge e Exame Nacionalidade são as referências complementares.

| Código | SIM 1 · Superior para a intenção consultada | SIM 2 · Mais apto para referência e citação |
|---|---|---|
| E12 | Distingue celebrante, país emissor, atos acessórios e reconhecimento de efeitos. Aplica a distinção a documentos de vários países. | Cita o regime de documentos da UE, o formulário multilingue e o Código do Registo Civil com as condições do respetivo âmbito. |
| E13 | Distingue recorte de outubro, distância da fila, atos preparatórios e passo para verificar o caso individual. | Mantém fonte única, delimita os dados secundários e liga a tramitação regulamentar e a consulta oficial à pergunta certa. |
| E14 | Distingue requisito autónomo, condição de nacionalidade, ligação efetiva, situações regulamentares e tradução. | A presunção tem referência ao art. 6.º, n.º 10, com âmbito e exceção explícitos. |
| A3 | Acrescenta roteiros por situação, incluindo decisões antigas e preparação de pedidos familiares, com ligação às páginas especializadas. | A cronologia e os atos estão ligados às normas precisas e ao destino de cada intenção. |

O E13 conserva os valores da compilação anterior e o marcador de cada prazo. Continua pendente a localização do quadro original referido no pilar de prazos. As decisões são editoriais.

## Verificação

- Build 107/107, com aviso de múltiplos lockfiles na deteção da raiz. Dez testes unitários de cotejo aprovados.
- Playwright em computador e iPhone 13 para A3, E5, E7 e E12–E14, com canónicos, sitemap, metadados, BlogPosting, FAQs, ligações e largura.
- Quiz de cônjuges testado nos caminhos «Até 3 anos» e «Mais de 3 anos» em ambos os formatos, com resultado próprio e ligações válidas. A triagem indica possibilidade de usar a via e necessidade de verificar os demais requisitos.

Os comandos e a próxima frente estão em [CONTINUIDADE-EDITORIAL.md](../CONTINUIDADE-EDITORIAL.md).
