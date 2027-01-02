# Piloto de marketing ViannaLegal: janeiro de 2027

**Estado: preparado, por aprovar. As peças do piloto ainda não foram publicadas, enviadas ou impulsionadas; só o artigo do LinkedIn já saiu.** Preparado a 28/12/2026. Tempos verbais acertados a 31/12/2026 para publicação em janeiro. Atualizado a 02/01/2027, com o site novo já no domínio.

## O que falta para começar
1. **Kathia aprova os conteúdos** de [`CONTEUDOS.md`](CONTEUDOS.md) e os [visuais](visuais).
2. **O código de medição deste PR entra no site.** O site no ar ainda não regista cliques no WhatsApp nem envios de formulário. Sem isso, a campanha sai sem medição. O domínio já não é pendência: o site novo está no ar desde 02/01/2027.
3. **Kathia confirma o WhatsApp e o horário** (pergunta 6 do formulário).
4. **No dia de cada publicação**, a IA verifica de novo se as portarias das provas saíram. Se tiverem saído, o C2 não sai como está: diz que ainda não estão disponíveis.

## O que já existe
| Canal ou ativo | Situação | Evidência |
|---|---|---|
| Site novo | No ar em viannalegal.com.br desde 02/01/2027, com 138 artigos | `docs/STATUS.md` |
| Site antigo | Guardado fora do domínio. Não apagar | `docs/STATUS.md` |
| Perfil da Empresa no Google | Criado e confirmado | Registo de 28/11/2026 |
| Instagram e Facebook | Existem; acesso para publicar não testado nesta tarefa | Registo de 28/11/2026 |
| LinkedIn da Kathia | Artigo «Nacionalidade portuguesa em 2027» publicado, com capa | Visto a 31/12/2026 |
| Agente de marketing e skills | Existem na rede (legenda, reaproveitamento, compliance, pacote de publicação) | `network-agents-setup/skills/marketing` |
| Agendador de redes (Postiz) | Integração descrita; ligação das contas não confirmada | `docs/ops/POSTIZ.md` do mesmo repositório |
| Google Analytics | Ativo, só com consentimento. Os três sinais do piloto só contam depois de este PR entrar | Código do site |

**Reutilização:** as skills `compliance_check` e `publish_package` já exigem aprovação humana e servem para este piloto. Não é preciso ferramenta nova.

## Temas por prioridade
| # | Tema | Porquê agora | Página do site |
|---|---|---|---|
| 1 | Qual regra vale para o meu pedido | O regulamento está em vigor desde 01/01/2027 | `/blog/pedidos-pendentes-a-19-de-maio-de-2026-o-que-se-aplica` |
| 2 | Neto: o que passa a ser pedido | Maior mudança para famílias brasileiras | `/blog/cidadania-portuguesa-para-netos-o-que-a-lei-exige` |
| 3 | Quem pode pedir online | Dúvida real; a regra do correio mudou em 01/01/2027 | `/blog/onde-pedir-nacionalidade-portuguesa` |
| 4 | O que trava o pedido no início | Regra nova, ajuda a preparar documentos | `/blog/por-que-processos-de-cidadania-portuguesa-sao-indeferidos-e-como-recorrer` |
| 5 | Portarias das provas | Publicar só quando saírem | `/blog/regulamentacao-da-lei-da-nacionalidade-1-2026` |

## Calendário (4 semanas)
As datas supõem aprovações até 04/01/2027. Se atrasarem, desloca-se tudo; a ordem mantém-se.

| Dia | Peça | Onde |
|---|---|---|
| Feito | Artigo «O que muda para quem já pediu» | LinkedIn da Kathia |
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
Cinco sinais diferentes, que nunca se somam:

| Sinal | O que é | Como | Limite |
|---|---|---|---|
| Clique no WhatsApp | **Intenção**: abriu a conversa, pode não ter escrito | Evento `whatsapp_clique` | Só conta quem aceita os cookies |
| Formulário ou teste enviado | O envio foi aceite pelo serviço | Eventos `formulario_enviado` e `quiz_enviado` | Idem. Não envia nomes, contactos nem respostas |
| Contacto recebido | Chegou mesmo ao escritório | Total dado pela Kathia | Só o total |
| Consulta marcada | | Total dado pela Kathia | Só o total |
| Processo aceite | | Total dado pela Kathia | Só o total |

- **Visitas por canal:** ligações com origem (`utm_source`, `utm_campaign=piloto-2027`), também só com cookies aceites.
- **Consentimento:** é lido de novo em cada sinal. Retirá-lo vale logo, também noutro separador já aberto. Nesse separador, o Google Analytics fica desligado.
- **Cobertura:** cada relatório diz que parte das visitas foi medida. Sem o total de visitas, escreve-se «desconhecida». Falta escolher de onde vem esse total no site real.
- **Origem no WhatsApp:** o texto já escrito diz «Vim pelo Instagram» (ou outro canal). A pessoa pode apagá-lo.
- **Pesquisa no Google:** Search Console, por página.

Resultado que interessa: **contactos recebidos → consultas marcadas → processos aceites**, por canal.

**Ainda não há valor de partida.** Mede-se na primeira semana com este código no ar. Não há previsão de contactos nem de receita, porque não existem dados que a sustentem.

## Automatização: construir e simular já, medir antes de aumentar
- **Já:** preparar, rever e simular. Não se espera pelas 4 semanas.
- **Publicar:** só com os pontos de «O que falta para começar» fechados e cada peça aprovada pela Kathia.
- **Aumentar o volume:** só depois de haver números reais de contactos recebidos.

### Ensaio com tema fictício
Em [`ensaio/`](ensaio). Vai do tema aprovado à [prévia pronta para revisão](ensaio/resultado/PREVIA.md), com o motor e o comando de publicação que já existem no `network-agents-setup`.

| Etapa | No ensaio | Bloqueio provado |
|---|---|---|
| 1. Tema | Tema inventado, sem regras legais | Sem aprovação do tema não há texto nem arte |
| 2. Texto, arte e pacote | Arte feita com o `gerar.py` do piloto | |
| 3. Crítica e conformidade | Regras fixas | Uma promessa de resultado bloqueia, mesmo com aprovação |
| 4. Aprovação do conteúdo | Aprovador de teste, não a Kathia | Sem aprovação, ou recusado, não passa |
| 5. Publicação | Agendamento simulado: 2. Publicações reais: 0 | Mudar o texto ou a arte depois de aprovar bloqueia, no próprio comando de envio da rede |
| 6. Medição | [Números inventados](ensaio/resultado/MEDICAO.md) | Recusa campos não previstos, como e-mail |

**O que o ensaio não prova:** a qualidade dos textos feitos por IA (aqui o trabalho dos agentes é simulado por regras fixas e a base de conhecimento é falsa), a ligação às contas das redes e o envio real.

**Para repetir:** instalar `runner/requirements.txt` do `network-agents-setup`, `playwright` e `pytest`, correr `npm ci` em `next-app`, e depois `python3 ensaio.py` e `python3 -m pytest test_ensaio.py` na pasta `ensaio`. O `network-agents-setup` tem de incluir o [PR #402](https://github.com/souzalrns/network-agents-setup/pull/402), já na `main`. O consentimento testa-se com `test_consentimento.py`; as instruções estão no início do ficheiro.
