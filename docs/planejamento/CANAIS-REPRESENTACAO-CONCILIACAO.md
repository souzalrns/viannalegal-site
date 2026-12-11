# N2, N5 e N6 · Canais e representação

| Intenção | Destino | Palavras / meta |
| --- | --- | ---: |
| N2 · Advogado, despachante ou assessoria | [Pedido online e mandato](../../next-app/content/blog/pedido-online-nacionalidade-portuguesa-advogado.mdx) | 2380 / 2000 |
| N5 · Pedido sem advogado | [Onde apresentar o pedido](../../next-app/content/blog/onde-pedir-nacionalidade-portuguesa.mdx) | 2499 / 1800 |
| N6 · Como funciona o acompanhamento | [Pedido online e mandato](../../next-app/content/blog/pedido-online-nacionalidade-portuguesa-advogado.mdx) | 2380 / 1800 |

**N2 · SIM 1.** A tabela ajuda a verificar separadamente o serviço adquirido, o profissional responsável, o mandato e a prova de entrega. **SIM 2.** A regra do canal profissional é citável junto da norma e o guia liga à pesquisa de inscrição. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/como-funciona-o-processo-de-cidadania-portuguesa) · [Portaria n.º 344/2023](https://diariodarepublica.pt/dr/detalhe/portaria/344-2023-224080873).

**N5 · SIM 1.** A secção responde diretamente a quem pode tratar do próprio pedido e orienta a consulta da ficha por modalidade e perfil. **SIM 2.** A resposta distingue quem presta a declaração dos requisitos do canal online e indica o primeiro passo. [Euro Dicas](https://www.eurodicas.com.br/cidadania-portuguesa/) · [Regulamento da Nacionalidade, art. 31.º](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175).

**N6 · SIM 1.** O guia mostra o que deve ser comprovado entre procuração, envio, pagamento, entrega de originais, notificações e acompanhamento. **SIM 2.** A tabela e os exemplos associam os atos aos documentos, incluindo o comprovativo eletrónico de submissão. [Relatório de canais](CANAIS-CONSULADOS-RELATORIO.md).

As decisões editoriais aproveitam o cotejo anterior, reexecutado sobre o HTML atual para os dois destinos. Citações e posicionamento dependem dos sistemas de pesquisa.

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
head -n 3 docs/planejamento/CANAIS-CONSULADOS-MAPA-COTEJO.csv >/tmp/canais-mapa.csv
python scripts/cotejo/lacunas.py --csv docs/planejamento/CANAIS-CONSULADOS-ESTRUTURA.csv \
  --mapa /tmp/canais-mapa.csv --revisao docs/planejamento/CANAIS-CONSULADOS-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-canais.md
```

O lote reúne C10, C11, O9 e N2, N5, N6. Build 162/162, dez testes, cotejos de registos e de canais sem ocorrências. Playwright aprovado em computador e iPhone 13 para os guias de canais, representação, escolha de advogado, certidões, divergências e retificação. O roteiro de verificação na Ordem já está no guia, com conclusão editorial de N1 e N3 ainda pendente.
