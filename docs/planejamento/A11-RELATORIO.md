# Cotejo editorial A11 · 03/12/2026

**Veredito. Sim, recomendaria as duas páginas revistas como referência para decidir o próximo passo.** O [registo por pergunta](A11-REVISAO.json) conserva as duas respostas de fecho por página e os trechos verificados. A escolha editorial foi feita entre as páginas consultadas. Citações efetivas por IA ficam por medir depois da publicação.

| Página | Pergunta que resolve | Palavras do corpo |
|---|---|---:|
| Processo parado | A espera ainda é fila, há notificação ou posso avaliar uma medida? | 1.670 |
| Indeferimento | Recebi uma exigência, uma proposta ou uma decisão final. O que muda na resposta e no prazo? | 1.521 |
| **Total do A11** | Meta de **3.000** para este pilar, distribuída pelas duas URLs existentes | **3.191** |

A página de urgência recebeu a atualização da fonte primária e está fora da contagem. Preservámos o destino específico de acompanhamento, a tabela única de prazos e as duas URLs principais. A chamada de contacto indica quais dados preparar sem prometer resultado ou prazo.

## O que mudou no cotejo

- **Processo parado.** O concorrente explica prioridade e vias judiciais. A versão revista acrescenta triagem por fase e notificação, acesso à informação, cronologia de prova, exceção da inscrição de nascimento no portal e o marco de vigência das alterações às custas. A comparação inicial foi com a [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/processo-de-cidadania-portuguesa-parado) e a complementar com a [Maricato Advocacia](https://maricato.com.br/conteudo/processo-de-nacionalidade-parado-o-que-fazer). P05, Q003 e Q004 orientaram as decisões.
- **Indeferimento.** Retirei o enunciado genérico de 30 dias para recurso e a promessa de reversão. O texto diferencia exigência, oportunidade de pronúncia, decisão final, notificação postal devolvida e efeitos de nova apresentação na transição de lei. Correção do limiar penal na referência ao art. 6.º, n.º 11, conforme a retificação. Cotejo com a [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/cidadania-portuguesa-indeferida-o-que-fazer), o [Regulamento consolidado](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175) e o [CPTA](https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2002-34464475). P06–P08, Q003, Q004 e Q019 orientaram as decisões.
- **Urgência.** O [texto oficial de 20/05/2026](https://irn.justica.gov.pt/API/IRNJUSTICA.DocumentPro/file/2026-05-20-uniformizacao-criterios-urgencia-nacionalidade#page=2) confirma 75 anos como fundamento, a revogação de 2022/2023 e as condições cumulativas da prioridade de menores no ponto 7. A fonte e o estado de arquivamento estão nas dúvidas 42 e 50. O download do ficheiro devolveu 503, mas o PDF oficial está indexado e o texto dos dois fólios pôde ser conferido.

## Validação

Base `4d4d988` da `main` e CSV do artefacto `15562910789`. **Código 0**, 15 perguntas extraídas e dois pontos adicionais. Higiene sem alertas nas duas páginas do cotejo. Build de 74/74 páginas, com o aviso existente de ESLint ausente.

```bash
npm --prefix next-app run build
TZ=Europe/Lisbon python scripts/cotejo/lacunas.py \
  --csv estrutura.csv \
  --mapa docs/planejamento/A11-MAPA-COTEJO.csv \
  --revisao docs/planejamento/A11-REVISAO.json \
  --html-dir next-app/.next/server/app \
  --maximo 0 --saida relatorio.md
```

Playwright em computador e telemóvel. Inspeção dos quadros renderizados, 16 FAQs visíveis alinhadas com os respetivos FAQPage, navegação interna, marcador de prazos de netos resolvido e hiperligação do IRN no artigo de urgência.
