# A2 · Filiação para filhos de portugueses nascidos no Brasil

**Veredito editorial em 03/12/2026. Sim, recomendaria esta página como referência para saber se a via de filho se aplica e qual documento procurar primeiro.** A escolha abrange as páginas comparadas, com foco na decisão do leitor brasileiro.

| Referência | O que oferece e o que a revisão acrescenta |
|---|---|
| [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/cidadania-portuguesa-para-filhos-o-guia-completo-para-2026) | Cobertura extensa de documentos, maiores/menores, riscos e canais. O artigo revisto torna explícitos a exceção judicial do art. 14.º, o prazo a partir do trânsito e o efeito distinto de atribuição e aquisição do progenitor. |
| [Portal da Justiça — filho nascido no estrangeiro](https://justica.gov.pt/Como-obter-nacionalidade-portuguesa/Nasceu-no-estrangeiro-e-e-filho-de-um-portugues) | Referência oficial para documentos e dispensa da certidão portuguesa se o requerente identificar o registo. O texto revisto mostra como aplicar a instrução à certidão brasileira e à referência do assento. |
| [Exame Nacionalidade — documentos](https://examenacionalidade.pt/br/guia/documentos-para-pedir-a-nacionalidade) | Perspetiva adicional sobre a recolha no Brasil. A versão ViannaLegal combina documentos com as duas datas que podem mudar a via: estabelecimento da filiação e início dos efeitos da nacionalidade do progenitor. |

O [registo completo](FILHOS-REVISAO.json) cobre as oito perguntas do CSV e dois pontos adicionais, com a secção HTML, a condição, a fonte e o próximo passo. As intenções gerais sobre pedir sozinho e residir na UE mantêm o guia como destino e têm ligações verificadas. O pilar de custos e a fonte única dos prazos continuam responsáveis pelos respetivos dados. A compilação de outubro de 2026 é apresentada como indicativa. O quadro original permanece pendente em A1-IRN-01. O artigo não altera a meta de 4.500 palavras do futuro guia geral de descendência A2.

## Validação

Base `3ba8aaa`, CSV do artefacto `15562910789` e leitura pública em 03/12/2026. **Código 0** no cotejo com `--maximo 0`, dez pontos validados e cinco perguntas coincidentes no HTML e no FAQPage. Corpo de aproximadamente 1.862 palavras. Build 74/74 com aviso de ESLint ausente. Playwright em computador e telemóvel confirmou ausência de rolagem horizontal nas três tabelas, marcadores de prazo resolvidos e respostas HTTP 200 para guia, documentos e contacto. Inspeção das capturas em ambos os formatos.

```bash
TZ=Europe/Lisbon python scripts/cotejo/lacunas.py \
  --csv docs/planejamento/FILHOS-ESTRUTURA.csv \
  --artigo next-app/content/blog/cidadania-portuguesa-para-filhos-de-portugueses-o-que-a-lei-exige.mdx \
  --url https://www.cidadaniaevisto.com.br/blog/cidadania-portuguesa-para-filhos-o-guia-completo-para-2026 \
  --html-dir next-app/.next/server/app \
  --revisao docs/planejamento/FILHOS-REVISAO.json \
  --termos 'filiação;assento português;casamento;transcrição;apostila;maiores;menores;vínculo efetivo|ligação à comunidade' \
  --elementos 'Kathia Vianna;pedir uma avaliação do seu caso' \
  --maximo 0 --saida relatorio.md
```

## Reconciliação B3–B4 · 11/12/2026

O guia mantém uma única URL e ganhou duas secções, «Se o filho já é maior de idade» e «Se o filho é menor de idade». O cotejo anterior foi reproduzido sobre o HTML atual com `--maximo 0`, após alinhar as duas referências ao art. 31.º com o diploma consolidado citado no corpo. Build 162/162. O Playwright aprovou o guia e três rotas relacionadas em computador e iPhone 13 antes do ajuste das referências.

- **B3.** A comparação favorece a secção do filho maior porque distingue a idade do requerente da data da filiação, identifica a situação judicial e explica qual certidão consultar. A resposta liga o passo à lei e pode ser citada sem depender da leitura da secção de menores.
- **B4.** A secção do menor distingue a prova de filiação da prova dos poderes de representação e indica como avançar quando os pais vivem separados. A orientação tem referência normativa próxima e uma ligação para o caso parental específico.

A avaliação editorial é favorável para as duas intenções. O destino conjunto preserva as metas individuais do catálogo como referência, sem criar artigos duplicados.
