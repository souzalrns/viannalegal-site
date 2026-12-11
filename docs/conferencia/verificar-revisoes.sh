#!/bin/sh
# Mostra, para cada artigo revisto na Onda 11 refeita, se mudou depois da revisão.
# Uso (na raiz do repo, com o main atualizado): sh docs/conferencia/verificar-revisoes.sh [ref]
# ref = ramo ou commit a comparar (por omissão HEAD). Para ver o texto alterado: git diff <commit> <ref> -- <ficheiro>
REF=${1:-HEAD}
while read -r slug commit; do
  f="next-app/content/blog/$slug.mdx"
  if git diff --quiet "$commit" "$REF" -- "$f"; then echo "OK        $slug"
  else echo "ALTERADO  $slug  (revisto em $commit)  -> git diff $commit $REF -- $f"; fi
done < "$(dirname "$0")/ONDA-11-REVISTOS.txt"
