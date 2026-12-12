# Pendência: conferir o PR #225 depois do merge (aberta em 12/12/2026)

O PR #225 (revisão visual v4, branch `design/revisao-visual-v4`, rascunho do GPT) foi criado antes do PR #226 e pode repor conteúdo retirado. O Luiz pediu ao GPT que atualize a branch, corrija e faça o merge.

## O que tem de estar verdade na main depois do merge
1. Sem paleografia (exceto o artigo de blog genérico `como-ler-registos-antigos-manuscritos-portugueses`).
2. Sem «Universidade de Lisboa», «Portucalense» nem `alumniOf` no JSON-LD (sem fonte; só com confirmação da Kathia).
3. Linha do tempo da Kathia: 2002 (OAB Brasil) e 2017 (OA Portugal). Nunca 2004. Decisão de 30/11/2026, dúvida 82.
4. Página `documentos` com o bloco «Registos antigos: conservatória ou arquivo?», com base no DL 324/2007 art. 15.º (30/50/100 anos) e CRC art. 14.º n.º 1, conferidos no DR em 12/12/2026. Sem a frase «disponíveis online».
5. Fotografia da Kathia tratada por IA: legenda visível; substituir pela original antes de publicar.

## Como conferir
Na raiz do repositório, na main atualizada: `bash docs/conferencia/verificar-pos-225.sh` (resultado «TUDO OK» ou lista de falhas).

## Se falhar
Corrigir num PR próprio (pronto para revisão, nunca rascunho) e avisar o Luiz com o link.
