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
