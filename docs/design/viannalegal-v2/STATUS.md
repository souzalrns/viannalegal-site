# STATUS — implementação da identidade visual V2

Branch: `design/viannalegal-handoff-v2` (sem merge no main até aprovação visual).

## Feito
- Materiais arquivados em Git (assets V2, arquivo histórico V3, MANIFESTO).
- `globals.css` consolidado: tokens aprovados, sem camadas sobrepostas.
- Componentes: `Icon` (16 SVG), `EditorialImage` (WebP 480/960/1600).
- Home reconstruída (hero com foto real, vias com ícones SVG, fases, recursos, CTA).
- Página da advogada com foto real; emojis do quiz ocultados (dados intactos).
- Playwright: 12 páginas × 320/390/430/768/1024/1440 px sem scroll horizontal.

## Falta
Refino fino de artigo (índice lateral), biblioteca (cards com imagem), calculadoras e contacto; comparação lado a lado com mockups; métricas de desempenho (Lighthouse); revisão visual por Luiz/ChatGPT.
(Lista original, parcialmente feita:) 

## Próximo comando
`cd next-app && npx next build && npx next start -p 3111 && python3 /tmp/shot.py 390 /quem-somos`

## Atualização 11/12/2026
- Biblioteca: botão do guia visível, rótulos de tema, cartões sem sublinhado.
- Home: cartões de recursos com proporção 16:9 correta.
- Medição de laboratório (servidor local, sem CDN; mobile 390 px, CPU 4x, rede 1,6 Mbps): home LCP 0,78 s, CLS 0,014; desktop LCP 0,22 s, CLS 0,032. Não são dados de campo.
- PR #207 passado de rascunho a pronto para revisão.
- Limitação: a imagem do bloco do guia pode surgir em branco em capturas de página inteira (carregamento diferido); em captura do elemento aparece normal.
