# STATUS — implementação da identidade visual V2

Branch: `design/viannalegal-handoff-v2` (sem merge no main até aprovação visual).

## Feito
- Materiais arquivados em Git (assets V2, arquivo histórico V3, MANIFESTO).
- `globals.css` consolidado: tokens aprovados, sem camadas sobrepostas.
- Componentes: `Icon` (16 SVG), `EditorialImage` (WebP 480/960/1600).
- Home reconstruída (hero com foto real, vias com ícones SVG, fases, recursos, CTA).

## Falta
Quem somos, páginas de serviço (vias, quanto-custa, documentos, prazos), artigo (TOC), biblioteca, quiz, calculadoras, contacto, testes Playwright 320–1440, comparação com mockups, desempenho, PR.

## Próximo comando
`cd next-app && npx next build && npx next start -p 3111 && python3 /tmp/shot.py 390 /quem-somos`
