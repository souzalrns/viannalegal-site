# L6–L10 · Direitos e documentos após a nacionalidade

Cinco guias novos e atualização do roteiro A12, que passa a ligar cada dúvida ao guia correspondente. O conteúdo foi comparado com a Cidadania e Visto e com as alternativas indicadas na [revisão por intenção](DIREITOS-CIDADAO-REVISAO.json). O mapa e o CSV conservam os títulos e as perguntas recolhidos; as fontes jurídicas e administrativas estão junto das respostas.

| Guia | Palavras / meta | SIM 1 · vantagem editorial nas comparações | SIM 2 · condições para citação |
| --- | ---: | --- | --- |
| [L6 · Voto](/blog/votar-com-nacionalidade-portuguesa-no-brasil) | 1425 / 1400 | Identifica o caderno eleitoral e o procedimento para legislativas, presidenciais e europeias, incluindo as mudanças de morada e de modalidade. | Respostas e quadro por eleição remetem para a CNE e para as regras de recenseamento publicadas no Diário da República. |
| [L7 · Mobilidade](/blog/viver-trabalhar-uniao-europeia-cidadao-portugues) | 2010 / 2000 | Desdobra a livre circulação nas formalidades aplicáveis a emprego, procura de trabalho, família, residência e exercício de profissão regulamentada. | Distingue estatutos, documentos e prazos com referências do Your Europe e da Comissão Europeia. |
| [L8 · Estudos](/blog/estudar-na-uniao-europeia-cidadao-portugues) | 1802 / 1800 | Separa cidadania, validade do diploma brasileiro e regime de acesso. Distingue propina, apoio para a pagar e bolsa de manutenção. | Respostas citáveis com as condições do Your Europe e os procedimentos de acesso publicados pela DGES. |
| [L9 · Saúde](/blog/sns-portugal-cartao-europeu-seguro-doenca) | 1809 / 1800 | Permite distinguir inscrição, cuidados em viagem, mudança e tratamento programado, incluindo a via do CDAM para visitas a partir do Brasil. | A condição de atribuição de cada documento e o próximo passo aparecem junto das referências oficiais. |
| [L10 · Conservação](/blog/manter-nacionalidade-portuguesa-documentos-validade) | 1210 / 1200 | Distingue caducidade documental, morada, retificação do assento e hipóteses legais de perda. | A resposta principal indica onde confirmar a situação e remete para a lei consolidada e os guias de perda, nulidade e reaquisição. |

Os dois SIM são juízos editoriais circunscritos às intenções e referências analisadas. A aplicação concreta de orientações eleitorais, universitárias e de saúde depende do ato, instituição ou Estado competente. O bloco não introduziu afirmações de prática do escritório que exijam confirmação da advogada.

## Reprodução

Na raiz do repositório, com as dependências do Next.js e do cotejo instaladas:

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py \
  --csv docs/planejamento/DIREITOS-CIDADAO-ESTRUTURA.csv \
  --mapa docs/planejamento/DIREITOS-CIDADAO-MAPA-COTEJO.csv \
  --revisao docs/planejamento/DIREITOS-CIDADAO-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-direitos-cotejo.md
npm --prefix next-app start -- -p 3119
```

Em outro terminal, executar:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3119 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-direitos-capturas \
  --rota /blog/votar-com-nacionalidade-portuguesa-no-brasil \
  --rota /blog/viver-trabalhar-uniao-europeia-cidadao-portugues \
  --rota /blog/estudar-na-uniao-europeia-cidadao-portugues \
  --rota /blog/sns-portugal-cartao-europeu-seguro-doenca \
  --rota /blog/manter-nacionalidade-portuguesa-documentos-validade \
  --rota /blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa
```

O build gerou 157 páginas estáticas. Os 10 testes do cotejo passaram e os cinco pareceres foram finalizados com `--maximo 0`. O Playwright aprovou as seis rotas em computador e iPhone 13. Foram inspecionadas as capturas das primeiras dobras nos dois formatos.
