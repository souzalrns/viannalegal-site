#!/usr/bin/env bash
# Verificador pós-merge do PR #225 (revisão visual v4). Correr na raiz do repositório, na main, DEPOIS de o #225 ser integrado.
# Confirma que nada do que foi retirado/ajustado em 12/12/2026 (PR #226) voltou e que o bloco dos registos antigos está presente.
cd "$(dirname "$0")/../.." || exit 2
falhas=0
ok(){ echo "OK     $1"; }
ko(){ echo "FALHA  $1"; falhas=$((falhas+1)); }

# 1. Paleografia: só pode existir no artigo de blog genérico sobre leitura de registos antigos.
n=$(grep -rIil "paleograf" next-app/content next-app/app next-app/components next-app/lib 2>/dev/null | grep -v "como-ler-registos-antigos-manuscritos-portugueses.mdx" | wc -l)
[ "$n" -eq 0 ] && ok "sem «paleograf» fora do artigo genérico de blog" || { ko "«paleograf» reapareceu em $n ficheiro(s):"; grep -rIil "paleograf" next-app/content next-app/app next-app/components next-app/lib | grep -v "como-ler-registos-antigos-manuscritos-portugueses.mdx"; }

# 2. Universidades sem fonte e alumniOf.
for termo in "Portucalense" "Universidade de Lisboa" "alumniOf"; do
  grep -rIq "$termo" next-app/content next-app/app next-app/components next-app/lib 2>/dev/null && ko "«$termo» reapareceu" || ok "sem «$termo»"
done

# 3. Linha do tempo: 2004 sem fonte; decisão = OAB Brasil desde 2002, OA Portugal desde 2017.
grep -rIn "ano: \"2004\"" next-app/components next-app/app next-app/lib 2>/dev/null | grep -q . && ko "linha do tempo ainda tem 2004" || ok "linha do tempo sem 2004"
grep -rIn "ano: \"2002\"" next-app/components next-app/app next-app/lib 2>/dev/null | grep -q . && ok "linha do tempo tem 2002" || ko "linha do tempo sem 2002 (OAB Brasil)"

# 4. Bloco «Registos antigos» na página documentos.
d=next-app/content/documentos.mdx
grep -q "Registos antigos: conservatória ou arquivo" "$d" && ok "documentos: bloco dos registos antigos presente" || ko "documentos: bloco dos registos antigos AUSENTE"
grep -q "324-2007-642527" "$d" && ok "documentos: link DL 324/2007" || ko "documentos: link DL 324/2007 ausente"
grep -q "1995-34525275" "$d" && ok "documentos: link CRC" || ko "documentos: link CRC ausente"
grep -qi "disponíveis online\|estão digitalizados e" "$d" && ko "documentos: frase da digitalização online voltou" || ok "documentos: sem frase da digitalização online"

echo; [ "$falhas" -eq 0 ] && echo "RESULTADO: TUDO OK" || echo "RESULTADO: $falhas FALHA(S)"
exit "$falhas"
