# Registo da implementação visual V2 (11/12/2026)

Branch `design/viannalegal-handoff-v2` · PR #207 (pronto para revisão, sem merge) · nada publicado no domínio principal.

## 1. Feito

| Área | O que foi implementado |
|---|---|
| Sistema | `globals.css` consolidado com os tokens aprovados (sem camadas sobrepostas); aliases dos nomes antigos para os módulos CSS existentes |
| Componentes | `Icon` (16 SVG), `EditorialImage` (WebP 480/960/1600, srcset/sizes, dimensões explícitas, lazy exceto LCP), `PageHero`, `CredentialStrip`, `ServiceStrip`, `CtaBand`, `ProfileTimeline`, `ProfileAreas` |
| Home (mockup 01) | Hero com foto real e frase «A herança que nenhum inventário divide»; credenciais com ícones; 6 vias com ícones SVG (sem emojis); bloco do guia com imagem; 4 fases do portal; banda «Por que a ViannaLegal» (texto já publicado); 3 cartões de recursos com imagem; CTA final |
| Perfil (02) | Hero com foto real; credenciais (20+ anos, 800+ processos, OA 56666p, presença em Portugal: atendimento direto e acompanhamento local); trajetória 2004 (OAB/RJ), 2017 (OA Portugal), hoje (800+ processos); frase em destaque sem atribuição; áreas de atuação em cartões |
| Serviços/vias (03) | Hero com percurso, imagem e resposta curta; atalhos com ícones sobre as âncoras existentes; tabelas com scroll local |
| Artigo/guia (04) | Capa verde, índice lateral (desktop) e recolhível (mobile), coluna de leitura 720–760 px |
| Biblioteca (06) | Pesquisa/filtro, cartões com rótulo de tema, guia em destaque (botão corrigido) |
| Quiz (07) | Hero; botões padronizados; emojis ocultados no ecrã (dados intactos) |
| Calculadoras (08) | Hero em «Quanto custa» + calculadora estilizada |
| Contacto (09) | Hero + formulário acessível |
| Transversal | Hero nas páginas Documentos, Prazos, Cidadania e Legislação; CTA final com imagem em todas as páginas; cabeçalho, rodapé, botões, formulários, WhatsApp e cookies com tokens novos; alvos ≥ 44 px; foco visível; safe-area; `prefers-reduced-motion` |
| Arquivo | Materiais V2/V3 em Git com `MANIFESTO.md/csv` (SHA-256); rejeitados guardados em `arquivo-historico/`, fora do site |

## 2. Testes feitos

- `next build` e `tsc --noEmit` sem erros.
- Playwright: 14 páginas × 320/390/430/768/1024/1440 px = 84 combinações, 0 com scroll horizontal.
- Teclado: 25–30 Tab seguidos em home, via de netos e contacto, todos com foco visível; skip link primeiro. Menu móvel abre. 0 alvos tácteis abaixo de 44 px. Scroll suave desligado com movimento reduzido. Ícones vistos a 16/24/32/48 px.
- Desempenho (**laboratório**, servidor local, sem CDN; não é dado de campo): mobile 390 px, CPU 4×, 1,6 Mbps: home LCP 760 ms, CLS 0,014; perfil LCP 272 ms; guia LCP 544 ms. Desktop: home LCP 176 ms, CLS 0,033.

## 3. Não feito, com motivo

| Item | Motivo |
|---|---|
| Menu com listas suspensas (Serviços, Guias, Sobre) e lupa | Mudaria a estrutura de navegação e URLs; restrição «não alterar URLs/funcionalidades» |
| «Passos 1–4» do processo (Análise, Preparação, Pedido ao IRN, Conclusão) | O site e o Vianna Gestão usam as 4 fases do portal (Submetido, Em análise, Para decisão, Concluído); mantidas |
| «Em resumo» nas vias | Duplicaria a resposta curta já presente no hero |
| Trajetória com 2019 para a Ordem | Contradizia o site; confirmado 2017 (consulta direta à OA) |
| Citação atribuída à Kathia | Não confirmada; mantida só a frase, sem atribuição |
| Números e prazos do mockup (24–34 meses, tarifas) | Contradizem o site (36–56 meses, quadros do IRN) |
| Imagens de pessoas geradas por IA (avós-netos, gerações, consulta ilustrativa; retrato do mockup) | Restrição: não usar IA como representação da Kathia, clientes ou instalações |
| Dados fictícios do mockup (OA 60.284, e-mail, localização) | Ilustrativos; nunca copiados |
| Lighthouse completo e INP | Dependem do preview Vercel/dados reais; ainda por medir |
| Verificação em telemóvel real e Safari iOS | Sem acesso a dispositivo; pendente de revisão humana |
| Comparação pixel a pixel com os mockups | Feita por captura lado a lado, não por diff automático |

## 4. Limitações conhecidas

- Ícones «filhos» e «netos» pouco explícitos a 16 px (legíveis, mas fracos).
- A imagem do bloco do guia na home pode surgir em branco em capturas de página inteira (carregamento diferido); em captura do elemento aparece normal.
- Fotografias dos cartões e heros são ilustrações do banco aprovado; imagem de IA não representa pessoas reais nem instalações.

## 5. Fatos confirmados pelo Luiz nesta sessão

- Inscrição na OA em 2017 (consulta direta à OA); inscrição na OAB/RJ em 2004.
- Atendimento direto (só a Kathia atende) e acompanhamento local (vai à Conservatória quando necessário).
- As fases do processo seguem as do portal, como no Vianna Gestão.

## 6. Próximos passos

1. Revisão visual no preview (telemóvel real e Safari iOS).
2. Lighthouse/INP no preview Vercel.
3. Decidir sobre o menu com listas suspensas (exige validar URLs).
4. Após aprovação visual, merge e troca de domínio (decisão do Luiz).
