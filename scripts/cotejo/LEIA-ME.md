# Cotejo: extrair a estrutura de artigos públicos

Ferramenta: [Crawl4AI](https://github.com/unclecode/crawl4ai) 0.9.6 (Apache-2.0), código aberto, corre no runner da GitHub Action. Não se usa a versão Cloud (paga).

## Como correr
Os artigos do concorrente estão em `/blog/sitemap.xml` (o `/sitemap.xml` principal só tem 31 páginas institucionais; `/servicos/sitemap.xml` e `/depoimentos/sitemap.xml` existem à parte). O `robots.txt` deles permite o rastreio, exceto `/admin`, `/api/` e `/busca`.

Actions → «Cotejo - extrair estrutura de artigos (Crawl4AI)» → Run workflow. Comece com `max_urls` = 10; se o resumo mostrar linhas `ok`, repita com 0 (todas). O CSV fica como artefacto `estrutura-csv` (14 dias).

## O que guarda
`url`, `estado`, `titulo`, `h1`, `cabecalhos` (H2/H3), `perguntas` (cabeçalhos com «?» e FAQPage), `meta_description`, `meta_keywords`, `canonical`, `data_publicacao`, `data_modificacao`, `autor`, `palavras` (só o número), `links_oficiais` e `links_outros` (links externos com texto âncora curto; oficiais = .gov.pt, .gov.br, .jus.br, .europa.eu, Diário da República e afins). O log mostra o resumo dos links oficiais. **Nunca** o texto dos parágrafos nem os valores do corpo do artigo.

## Regras
- Respeita o `robots.txt` (linhas `bloqueado_robots` ficam registadas) e espera 1 s entre pedidos.
- É para cotejar perguntas e estrutura. Os valores e as normas confirmam-se sempre na fonte primária, nunca no concorrente.
- Não testado contra o site real na criação: o primeiro passo é o teste de 10 URLs.

Use o [método de revisão editorial](METODO-COTEJO-LACUNAS.md) para ler as páginas, aprovar cobertura pergunta a pergunta e demonstrar os ganhos no HTML da ViannaLegal. A extração estrutural é uma entrada desse trabalho.
