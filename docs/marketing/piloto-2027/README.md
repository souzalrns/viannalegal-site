# Piloto de marketing ViannaLegal: janeiro de 2027

**Estado: preparado, por aprovar. Nada foi publicado, enviado ou impulsionado.** Preparado a 28/12/2026.

## O que falta para começar
1. **Kathia aprova os conteúdos** de [`CONTEUDOS.md`](CONTEUDOS.md) e os [visuais](visuais).
2. **Luiz aprova o corte do domínio.** As páginas recomendadas nos textos só existem no site novo. Publicar antes levaria as pessoas ao site antigo, sem esse conteúdo.
3. **Kathia confirma o WhatsApp e o horário** (pergunta 6 do formulário).
4. **No dia de cada publicação**, a IA verifica de novo se as portarias das provas saíram.

## O que já existe
| Canal ou ativo | Situação | Evidência |
|---|---|---|
| Site novo | 138 artigos, fora do domínio | Repositório |
| Site antigo | No ar em viannalegal.com.br | Produção |
| Perfil da Empresa no Google | Criado e confirmado | Registo de 28/11/2026 |
| Instagram e Facebook | Existem; acesso para publicar não testado nesta tarefa | Registo de 28/11/2026 |
| LinkedIn da Kathia | Artigo de 7.367 caracteres em rascunho, com capa | Lido a 26/12/2026 |
| Agente de marketing e skills | Existem na rede (legenda, reaproveitamento, compliance, pacote de publicação) | `network-agents-setup/skills/marketing` |
| Agendador de redes (Postiz) | Integração descrita; ligação das contas não confirmada | `docs/ops/POSTIZ.md` do mesmo repositório |
| Google Analytics | Ativo, só com consentimento | Código do site |

**Reutilização:** as skills `compliance_check` e `publish_package` já exigem aprovação humana e servem para este piloto. Não é preciso ferramenta nova.

## Temas por prioridade
| # | Tema | Porquê agora | Página do site |
|---|---|---|---|
| 1 | Qual regra vale para o meu pedido | O regulamento entra em vigor a 01/01/2027 | `/blog/pedidos-pendentes-a-19-de-maio-de-2026-o-que-se-aplica` |
| 2 | Neto: o que passa a ser pedido | Maior mudança para famílias brasileiras | `/blog/cidadania-portuguesa-para-netos-o-que-a-lei-exige` |
| 3 | Quem pode pedir online | Dúvida real; o correio deixa de estar previsto | `/blog/onde-pedir-nacionalidade-portuguesa` |
| 4 | O que trava o pedido no início | Regra nova, ajuda a preparar documentos | `/blog/por-que-processos-de-cidadania-portuguesa-sao-indeferidos-e-como-recorrer` |
| 5 | Portarias das provas | Publicar só quando saírem | `/blog/regulamentacao-da-lei-da-nacionalidade-1-2026` |

## Calendário (4 semanas)
As datas supõem aprovações até 04/01/2027. Se atrasarem, desloca-se tudo; a ordem mantém-se.

| Dia | Peça | Onde |
|---|---|---|
| Ter 05/01 | Artigo «O que muda para quem já pediu» | LinkedIn da Kathia |
| Qui 07/01 | C1 · Duas datas (6 imagens) | Instagram, Facebook |
| Ter 12/01 | C2 · Neto em 2027 (6 imagens) | Instagram, Facebook |
| Qui 14/01 | Versão curta do C2 | LinkedIn, Google |
| Ter 19/01 | P3 · Quem pode pedir online | Instagram, Facebook, Google |
| Ter 26/01 | P4 · O que trava o pedido | Instagram, Facebook, LinkedIn |
| Sex 29/01 | Balanço com números reais | Relatório para o Luiz |

São duas publicações por semana no máximo. Se as portarias saírem, o tema 5 passa à frente.

## Distribuição gratuita
- Canais próprios: Instagram, Facebook, LinkedIn, Perfil no Google e Estado do WhatsApp.
- Cada peça leva a uma página concreta do site.
- **Sem** anúncios pagos, mensagens a desconhecidos, publicações em grupos a oferecer serviços ou contacto com clientes atuais. São regras deste piloto; a Kathia valida o enquadramento na Ordem.

## Como se mede
| Sinal | Como | Limite |
|---|---|---|
| Visitas por canal | Ligações com origem (`utm_source`, `utm_campaign=piloto-2027`) | Só conta quem aceita os cookies |
| Contactos pelo site | Evento `contacto` (WhatsApp, formulário, quiz) | Idem. Não envia nomes, contactos nem respostas |
| Origem no WhatsApp | O texto já escrito diz «Vim pelo Instagram» (ou outro canal) | A pessoa pode apagar o texto |
| Pesquisa no Google | Search Console, por página | Sem dados pessoais |

Resultado que interessa: **contactos → consultas marcadas → processos aceites**, por canal. Os dois últimos números vêm da Kathia, só como totais.

**Ainda não há valor de partida.** Mede-se na primeira semana depois do corte. Não há previsão de contactos nem de receita, porque não existem dados que a sustentem.

## Quando automatizar
Só depois das 4 semanas, com pelo menos um canal a trazer contactos comprovados. Mesmo assim, cada peça continua a precisar da aprovação da Kathia.
