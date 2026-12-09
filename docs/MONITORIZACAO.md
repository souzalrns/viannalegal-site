# Monitorização periódica: fontes oficiais, prazos e artigos

Objetivo: detetar alterações na lei, nas taxas, nas páginas oficiais e nos prazos, e saber logo que artigos rever.
Matriz fonte→artigos (gerada): `docs/MONITORIZACAO-MATRIZ.md`. Para regenerar: `python3 scripts/mapa-fontes.py`.

## Como se deteta uma mudança
Cada fonte tem um **marcador de mudança** (data/versão visível). Compara-se com a coluna «Última leitura»; se diferir, abre-se a fonte, vê-se o que mudou e consulta-se a matriz para rever os artigos afetados.

| # | Fonte | Marcador de mudança | Última leitura | Cadência | Onde afeta |
|---|---|---|---|---|---|
| 1 | Lei da Nacionalidade consolidada (DRE `lei-organica/2026-1123746975`) | Cabeçalho «Versão consolidada» e lista de diplomas que a alteram | 09/12/2026 (LO 1/2026 + Retificação 17/2026) | Semestral | ~120 artigos; `/lei`; `docs/fontes/lei-*` |
| 2 | Regulamento da Nacionalidade (DRE `decreto-lei/2006-34442175`) | Lista «Alterado pelo/a …» e prazo do art. 4.º da LO (90 dias; ver dúvida 131) | 09/12/2026 | Semestral | ~30 artigos |
| 3 | RERN (DRE `decreto-lei/2001-34475775`) | Alterações ao art. 10.º e ao art. 18.º (2.1.1 €175; 2.2.1 €250; 3.1 €120; 4.2 €30; 7.1.x certidões) | 09/12/2026 | Semestral | taxas (`/quanto-custa`, artigos de taxas) |
| 4 | CRC (DRE `decreto-lei/1995-34525275`) | «Alterado pelo/a …» | 09/12/2026 | Semestral | certidões, casamento, nome |
| 5 | Deliberação IRN de urgência (20/05/2026) | Nova deliberação ou revogação | 09/12/2026 | Semestral | 6 páginas de urgência |
| 6 | Portal da Justiça: «Como obter a nacionalidade» (filho, neto, cônjuge, residência, menores…) | «Atualizado em» no topo de cada página | Filho de português: 23.11.2026; Pedido por correio: 09.11.2026 | Semestral | listas de documentos (34 artigos citam «neto») |
| 7 | Portal da Justiça: Consultar estado do processo; Pedir certidão de óbito; IRN «Informações relevantes» e «Tradução de documentos» | «Atualizado em» | Óbito 20.11.2026; IRN informações 29.10.2026; IRN tradução 28.07.2026; estado do processo a registar | Semestral | 35 artigos |
| 8 | IRN: Custos, Tradução de documentos, Modelos 1C/1D (só leitura interna; não linkar no site) | Valores e «ver=» do PDF | Modelo 1D: ver=2019-06-06 (consulta 09/12/2026) | Semestral | `docs/fontes/modelo-1*.md` |
| 9 | Portal das Comunidades (registo de nascimento/casamento/óbito no estrangeiro) | Data da página | a registar | Semestral | registos consulares |
| 10 | Quadros de prazos do IRN (compilação de outubro/2026; `next-app/content/prazos-data.ts`) | Novo quadro publicado | outubro/2026 | Semestral | 10 chaves `{{prazo:…}}` (ver matriz) |

## Rotina (semestral)
1. **A cada 6 meses (julho e janeiro):** ler todas as fontes da tabela (cerca de meio dia) e registar a data lida em «Última leitura».
2. Prazos: comparar o quadro novo com `prazos-data.ts`; alterar **só aí** (os textos leem de lá).
3. Se algo mudou: branch `monitorizacao/AAAA-MM-DD`, usar a matriz para listar os artigos afetados, rever só esses, atualizar `date_modified`, FAQ visível+schema e `docs/fontes/` (guardar a nova cópia do texto) e fundir por PR.
4. Registar em `docs/conferencia/MONITORIZACAO-LOG.md` (data, fonte, o que mudou, artigos tocados).
5. Fora do ciclo, só se houver notícia concreta de alteração legal (nova lei, decreto regulamentar do art. 4.º da LO 1/2026, dúvida 131): ler logo essa fonte.

## Limites
- O shell não alcança irn.justica.gov.pt; as leituras do IRN/Portal/DRE fazem-se por Chrome ou WebFetch.
- Mudança de prática do IRN (não escrita) não é detetável aqui: vai para a ronda com a Kathia (`docs/RONDA-FINAL-KATHIA.md`).
