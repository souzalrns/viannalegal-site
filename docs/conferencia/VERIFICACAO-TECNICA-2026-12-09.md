# Verificação técnica (09/12/2026)

Origem: duas análises externas (checklist de site e concorrência). Só o que o código confirma.

## Feito
- Formulário de contacto: `autocomplete` nos campos, `aria-invalid`/`aria-describedby` ligando cada erro ao campo, `role="alert"` nos erros e `role="status"` no sucesso, honeypot com `aria-hidden`.
- Layout: link «Saltar para o conteúdo» e alvo `#conteudo` (WCAG 2.4.1).

## Confirmado já existente
`lang="pt-BR"`, `:focus-visible`, `prefers-reduced-motion`, `aria-label` na navegação, HSTS preload, X-Frame-Options, nosniff, Referrer/Permissions-Policy, `frame-ancestors 'none'`, honeypot. Imagens decorativas com `alt=""`.

## Não alterado (decisão)
- CSP `script-src 'unsafe-inline'`: o Next injeta scripts inline na hidratação; tirá-lo exige nonces por pedido (páginas passam a dinâmicas, perde-se SSG). Mantido; reavaliar se houver necessidade de auditoria externa (pentest, DUVIDAS 19).
- Anti-spam: o honeypot fica; o Web3Forms tem filtro próprio. Sem captcha (custo/atrito).

## Pendente, não é código
Lighthouse/PageSpeed e Search Console após a troca de domínio; auditoria WCAG com leitor de ecrã (manual); prova social só dentro das regras da OA, com a Kathia.
