# Monitorização periódica: fontes oficiais, prazos e artigos

Objetivo: detetar alterações na lei, nas taxas, nas páginas oficiais e nos prazos, e saber logo que artigos rever.
Matriz fonte→artigos (gerada): `docs/MONITORIZACAO-MATRIZ.md`. Para regenerar: `python3 scripts/mapa-fontes.py`.

## Como se deteta uma mudança
Cada fonte tem um **marcador de mudança** (data/versão visível). Compara-se com a coluna «Última leitura»; se diferir, abre-se a fonte, vê-se o que mudou e consulta-se a matriz para rever os artigos afetados.

| # | Fonte | Marcador de mudança | Última leitura | Cadência | Onde afeta |
|---|---|---|---|---|---|
| 1 | Lei da Nacionalidade consolidada (DRE `lei-organica/2026-1123746975`) | Cabeçalho «Versão consolidada» e lista de diplomas que a alteram | 09/12/2026 (LO 1/2026 + Retificação 17/2026) | Semanal | ~120 artigos; `/lei`; `docs/fontes/lei-*` |
| 2 | Regulamento da Nacionalidade (DRE `decreto-lei/2006-34442175`) | Lista «Alterado pelo/a …» e prazo do art. 4.º da LO (90 dias; ver dúvida 131) | 09/12/2026 | Semanal (até sair a adaptação) | ~30 artigos |
| 3 | RERN (DRE `decreto-lei/2001-34475775`) | Alterações ao art. 10.º e ao art. 18.º (2.1.1 €175; 2.2.1 €250; 3.1 €120; 4.2 €30; 7.1.x certidões) | 09/12/2026 | Mensal | taxas (`/quanto-custa`, artigos de taxas) |
| 4 | CRC (DRE `decreto-lei/1995-34525275`) | «Alterado pelo/a …» | 09/12/2026 | Trimestral | certidões, casamento, nome |
| 5 | Deliberação IRN de urgência (20/05/2026) | Nova deliberação ou revogação | 09/12/2026 | Mensal | 6 páginas de urgência |
| 6 | Portal da Justiça: «Como obter a nacionalidade» (filho, neto, cônjuge, residência, menores…) | «Atualizado em» no topo de cada página | Filho de português: 23.11.2026; Pedido por correio: 09.11.2026 | Quinzenal | listas de documentos (34 artigos citam «neto») |
| 7 | Portal da Justiça: Consultar estado do processo | «Atualizado em» | a registar | Mensal | 35 artigos |
| 8 | IRN: Custos, Tradução de documentos, Modelos 1C/1D (só leitura interna; não linkar no site) | Valores e «ver=» do PDF | Modelo 1D: ver=2019-06-06 (consulta 09/12/2026) | Mensal | `docs/fontes/modelo-1*.md` |
| 9 | Portal das Comunidades (registo de nascimento/casamento/óbito no estrangeiro) | Data da página | a registar | Trimestral | registos consulares |
| 10 | Quadros de prazos do IRN (compilação de outubro/2026; `next-app/content/prazos-data.ts`) | Novo quadro publicado | outubro/2026 | Mensal | 10 chaves `{{prazo:…}}` (ver matriz) |

## Rotina
1. **Semanal (15 min):** fontes 1 e 2 (DRE) e 6 (Portal). Registar a data lida em «Última leitura».
2. **Mensal:** fontes 3, 5, 7, 8, 10. Prazos: comparar o quadro novo com `prazos-data.ts`; alterar **só aí** (os textos leem de lá).
3. **Trimestral:** fontes 4 e 9 e uma amostra de 10 artigos (links vivos, valores, prazos).
4. Se algo mudou: abrir branch `monitorizacao/AAAA-MM-DD`, usar a matriz para listar artigos, rever só esses, atualizar `date_modified`, FAQ visível+schema, `docs/fontes/` (guardar a nova cópia do texto) e fundir por PR.
5. Registar em `docs/conferencia/MONITORIZACAO-LOG.md` (data, fonte, o que mudou, artigos tocados).

## Limites
- O shell não alcança irn.justica.gov.pt; as leituras do IRN/Portal/DRE fazem-se por Chrome ou WebFetch.
- Mudança de prática do IRN (não escrita) não é detetável aqui: vai para a ronda com a Kathia (`docs/RONDA-FINAL-KATHIA.md`).
