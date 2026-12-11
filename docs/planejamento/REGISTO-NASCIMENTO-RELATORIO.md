# B2 · Inscrição ou transcrição do nascimento

O guia foi ampliado na rota existente para 1805 palavras, com meta de 1800.

**SIM 1.** A Cidadania e Visto explica o uso do assento e o ato de transcrição de casamento. O Portal das Comunidades descreve as formas consulares de registar o nascimento. A página acrescenta um percurso a partir de três situações: nascimento já registado, certidão estrangeira disponível e impossibilidade de a obter. Também explica como separar representação, filiação e estado civil. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Portal das Comunidades Portuguesas](https://portaldascomunidades.mne.gov.pt/pt/atendimento/no-estrangeiro/servicos-consulares/registo-civil/nascimento).

**SIM 2.** A tabela identifica o primeiro documento e a pergunta seguinte para cada cenário. A secção sobre a escolha do procedimento remete para a norma aplicável e distingue o registo civil de nascimento do registo de casamento. O juízo de adequação para citação é editorial. [Regulamento da Nacionalidade, art. 50.º](https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175).

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
python scripts/cotejo/lacunas.py --csv docs/planejamento/REGISTO-NASCIMENTO-ESTRUTURA.csv \
  --mapa docs/planejamento/REGISTO-NASCIMENTO-MAPA-COTEJO.csv \
  --revisao docs/planejamento/REGISTO-NASCIMENTO-REVISAO.json \
  --html-dir next-app/.next/server/app --maximo 0 --saida /tmp/vianna-b2.md
```

Build 162/162, dez testes, cotejo estrito sem ocorrências. Playwright aprovado em computador e iPhone 13 para o guia e a rota geral de filhos de portugueses. Capturas em `/workspace/shared/downloads/viannalegal-registo-b2`.
