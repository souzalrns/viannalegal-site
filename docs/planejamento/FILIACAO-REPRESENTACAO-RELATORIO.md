# Lote de filiação · Conciliação e validação

O lote fecha B2, B3, B4, B5, B6, B8, B9, B11 e B12 em sete rotas existentes. B9 já está na main como L5. B3 e B4 usam o guia geral de filhos como destino comum. O lote inclui também M8 e M9, já validados e preparados na mesma branch.

| Intenção | Destino e evidência |
| --- | --- |
| B2 · Inscrição ou transcrição | [Relatório de registo de nascimento](REGISTO-NASCIMENTO-RELATORIO.md) |
| B3 e B4 · Filhos maiores e menores | [Relatório de filiação](FILHOS-RELATORIO.md) |
| B5 e B8 · Filho nascido fora do casamento e ausência de filiação no registo | [Rota comum, 1508 palavras](../../next-app/content/blog/cidadania-portuguesa-para-filhos-nascidos-fora-do-casamento.mdx) |
| B6 · Pais separados | [Rota existente, 1409 palavras](../../next-app/content/blog/cidadania-portuguesa-para-filhos-de-pais-separados.mdx) |
| B9 · Progenitor naturalizado após o nascimento | [Relatório de transmissão](DOCUMENTOS-POS-APROVACAO-RELATORIO.md) |
| B11 e B12 · Adoção e perda | [Relatório de adoção e perda](ADOTADOS-PERDA-FILIACAO-RELATORIO.md) |
| M8 · Trabalho e estudo | [Relatório de naturalização](TRABALHO-ESTUDO-NACIONALIDADE-RELATORIO.md) |
| M9 · Viver entre Brasil e Portugal | [Relatório de vida entre países](VIDA-ENTRE-PAISES-RELATORIO.md) |

**B5 · SIM 1.** A página distingue os efeitos do estabelecimento da filiação na menoridade e a exceção judicial na vida adulta. **SIM 2.** A tabela e os exemplos indicam a data relevante e citam o art. 14.º junto das condições. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Lei da Nacionalidade](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).

**B8 · SIM 1.** A mesma página separa ausência de assento, ausência de filiação e reconhecimento posterior e indica as provas que permitem distinguir os casos. **SIM 2.** A resposta é extraível por situação e encaminha a confirmação da data para o documento correspondente. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Lei da Nacionalidade](https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975).

**B6 · SIM 1.** O guia diferencia a residência da criança dos poderes para praticar o ato e indica o que perguntar ao serviço quando existe decisão estrangeira. **SIM 2.** A tabela associa documento e próximo passo à condição e a resposta remete ao art. 31.º. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Regulamento da Nacionalidade](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175).

Os pareceres são editoriais e valem para a comparação documentada.

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/FILIACAO-REPRESENTACAO-ESTRUTURA.csv \
  --mapa docs/planejamento/FILIACAO-REPRESENTACAO-MAPA-COTEJO.csv \
  --revisao docs/planejamento/FILIACAO-REPRESENTACAO-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-filiacao.md
```

As restantes verificações são reproduzíveis pelos comandos nos relatórios associados.

Validação conjunta: build 162/162, dez testes, cotejos sem ocorrências e nove rotas aprovadas em computador e iPhone 13. Relatórios de execução e capturas em `/workspace/shared/downloads/viannalegal-filiacao-lote`.
