# M1 e conciliação de M12 · Dupla nacionalidade

**M1** reaproveita a URL estabelecida `/blog/dupla-cidadania-brasil-portugal-vantagens`. A contagem editorial ficou em 2243 palavras para a meta de 2200.

**SIM 1.** A Cidadania e Visto trata da sequência posterior à aprovação, enquanto Nacionalidade Portuguesa se concentra nos benefícios. O guia acrescenta a decisão prática para quem mantém vínculos nos dois países, organizada por documento, entidade competente e situação familiar. Explica como conferir os dados antes de viajar, mudar de residência ou atualizar um registo. [Cidadania e Visto](https://www.cidadaniaevisto.com.br/blog/o-que-fazer-depois-da-cidadania-portuguesa-aprovada) · [Nacionalidade Portuguesa](https://www.nacionalidadeportuguesa.com.br/vantagens-da-nacionalidade-portuguesa/).

**SIM 2.** A resposta imediata, a tabela por situação e os exemplos dão contexto à regra citável. O art. 27.º fundamenta a prevalência da nacionalidade portuguesa perante a lei portuguesa, com referências específicas para mobilidade, saúde e documentação. As perguntas especializadas remetem aos guias correspondentes. A avaliação é editorial. [Lei da Nacionalidade](https://diariodarepublica.pt/dr/legislacao-consolidada/lei/1981-34536975) · [Your Europe — residência](https://europa.eu/youreurope/citizens/residence/residence-rights/index_pt.htm).

**M12** já tem URL própria na main. O tema estava desenvolvido parcialmente. A página existente foi preservada, corrigida quanto ao art. 12 da Constituição brasileira e ampliada com a distinção entre as regras de Portugal, Brasil e do terceiro Estado. A meta de 1500 palavras e o cotejo dedicado permanecem pendentes. [Emenda Constitucional 131/2023](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc131.htm).

**Escopo do PR.** Validação local de L11, L12, M1 e M2, atualização de A12 e K7 e correção da página existente de M12. M1 cobre a utilização das duas nacionalidades. M2 responde à perda da nacionalidade brasileira. M10 fica reservado ao levantamento de direitos e deveres. M12 trata de quem já tem outra nacionalidade ao requerer a portuguesa.

## Reprodução

Na raiz do repositório, após instalar as dependências do Next.js e do cotejo:

```sh
npm --prefix next-app run build
python scripts/cotejo/test_lacunas.py
for bloco in DUPLA-CIDADANIA MUDANCA-RENOVACAO NACIONALIDADE-BRASILEIRA; do
  python scripts/cotejo/lacunas.py \
    --csv "docs/planejamento/${bloco}-ESTRUTURA.csv" \
    --mapa "docs/planejamento/${bloco}-MAPA-COTEJO.csv" \
    --revisao "docs/planejamento/${bloco}-REVISAO.json" \
    --html-dir next-app/.next/server/app --maximo 0 \
    --saida "/tmp/vianna-${bloco}.md" || exit
done
npm --prefix next-app start -- -p 3124
```

Em outro terminal:

```sh
python scripts/cotejo/validar_casamento.py --base http://127.0.0.1:3124 \
  --chromium /usr/bin/chromium --capturas /tmp/vianna-lote-capturas \
  --rota /blog/dupla-cidadania-brasil-portugal-vantagens \
  --rota /blog/cidadania-portuguesa-para-brasileiros-com-dupla-nacionalidade-nao-portuguesa \
  --rota /blog/renovar-documentos-portugueses-no-brasil \
  --rota /blog/mudar-para-portugal-depois-da-cidadania \
  --rota /blog/perde-nacionalidade-brasileira-ao-obter-portuguesa \
  --rota /blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa \
  --rota /blog/perda-nacionalidade-portuguesa-casos-previstos
```

O build gerou 161 páginas. Os 10 testes do cotejo passaram e os quatro guias completos obtiveram decisão final sem ocorrências. O Playwright aprovou as sete rotas em computador e iPhone 13. A inspeção das capturas incluiu as primeiras dobras nos dois formatos.
