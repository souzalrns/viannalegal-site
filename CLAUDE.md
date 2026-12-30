# CLAUDE.md — viannalegal-site

## Bootstrap obrigatório (sempre, sem o utilizador pedir)

1. Ler `docs/STATUS.md`.
2. Ecossistema: https://github.com/souzalrns/network-agents-setup/blob/main/docs/STATUS-ECOSSISTEMA.md
3. Resumir: produção, conteúdo (Lei Orgânica 1/2026), próximos passos técnicos.
4. Só depois agir.

Não esperar o utilizador dizer “lê o STATUS”.

## Fontes e plano (já no repositório)

- Textos oficiais da lei e do RERN: `docs/fontes/` (ler o `LEIA-ME.md`). Não pedir o PDF ao Luiz: já está lá.
- Plano das 50 páginas e auditoria dos 83 artigos antigos: `docs/planejamento/` (`PLANEJAMENTO-ARTIGOS.md`, `LISTA-FINAL-PAGINAS.md`). Das 50, só 4 são escrita nova; as outras são revisão de artigos já no site.
- Dúvidas pendentes: `docs/DUVIDAS.md`.

## Identidade

- Site cidadania portuguesa (Kathia Vianna) — Vite + React + TS.
- Produção: https://viannalegal.com.br
- Conteúdo jurídico final: validação da advogada, não inventar norma.
- Agente técnico: `viannalegal` no MCP.

## Regras

- Manter schema FAQPage / SEO ao alterar artigos.
- Não remover conteúdo legal sem substituição alinhada à legislação atual.
- Dúvidas já respondidas pela Kathia fora do site: ver "REGISTO DE VALIDAÇÃO" em `docs/DUVIDAS.md`. Não as voltar a pedir (nem à Kathia, nem ao Luiz). Certidão reprográfica + digitada: prática do escritório, validada pela Kathia (entra como prática confirmada). «RG com menos de 10 anos» NÃO está confirmado (a Kathia disse que não é bem assim): não publicar. Certificado A2 não se aplica a brasileiros. Antecedentes criminais 3 meses: orientação do IRN confirmada pela Kathia.

## Revisão «completa» ou «total»: ordem permanente do Luiz

- Quando o Luiz pede revisão, conferência ou leitura completa/total, cada artigo é lido por inteiro, com cada remissão legal, prazo, valor e ligação conferidos na fonte. Passagem mecânica (ligações, FAQ, datas, scripts) nunca substitui isto e nunca se chama «revisão».
- Um artigo só conta como revisto se o slug estiver em `docs/conferencia/LEITURA-INTEGRAL.txt`. Ao terminar a leitura de um artigo, acrescentar o slug nesse ficheiro no mesmo commit.
- Antes de dizer a quantidade de revistos, correr `sh docs/conferencia/verificar-leitura-integral.sh` e usar o número que ele dá.
- Se o volume não couber na sessão, parar no limite, deixar o ponto de retoma escrito e dizer quantos ficaram por ler. Não reduzir o método.
