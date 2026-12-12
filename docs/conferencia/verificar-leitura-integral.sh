#!/bin/sh
# Lista os artigos do blog SEM registo de leitura integral. Sai com erro se houver algum.
# Uso: sh docs/conferencia/verificar-leitura-integral.sh
cd "$(git rev-parse --show-toplevel)" || exit 2
n=0
for f in next-app/content/blog/*.mdx; do
  s=$(basename "$f" .mdx)
  if ! grep -qx "$s" docs/conferencia/LEITURA-INTEGRAL.txt; then echo "SEM LEITURA INTEGRAL: $s"; n=$((n+1)); fi
done
echo "Total sem leitura integral: $n"
[ "$n" -eq 0 ]
