"""Extrai a ESTRUTURA de artigos públicos (título, cabeçalhos, perguntas) para cotejo editorial.

Guarda só URL, título, H1, H2/H3, perguntas (cabeçalhos com "?" e FAQPage em JSON-LD) e
os links EXTERNOS (URL e texto âncora curto), separados em oficiais e outros,
mais sinais de SEO: meta description (até 300 caracteres), meta keywords, canonical, datas, autor
e o NÚMERO de palavras (o texto do corpo nunca é guardado).
Nunca guarda o texto dos parágrafos nem valores/números do corpo do artigo.
Respeita robots.txt e espera pelo menos 1 segundo entre pedidos.

Uso: python extrair_estrutura.py "<sitemap1> [sitemap2 ...]" <saida.csv> [max_urls]
(vários sitemaps separados por espaço ou vírgula)
"""
import asyncio
import csv
import json
import sys
import time
import urllib.request
import urllib.robotparser
import xml.etree.ElementTree as ET
from urllib.parse import urlparse, urldefrag

from bs4 import BeautifulSoup
from crawl4ai import AsyncWebCrawler, CrawlerRunConfig

UA = "ViannaLegalCotejo/1.0 (estudo editorial; contacto: viannalegal.com.br)"
PAUSA = 1.0


def ler(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def urls_do_sitemap(url: str, vistos=None) -> list[str]:
    vistos = vistos if vistos is not None else set()
    if url in vistos:
        return []
    vistos.add(url)
    raiz = ET.fromstring(ler(url))
    locs = [e.text.strip() for e in raiz.iter() if e.tag.endswith("}loc") and e.text]
    if raiz.tag.endswith("sitemapindex"):
        out = []
        for sub in locs:
            out += urls_do_sitemap(sub, vistos)
            time.sleep(PAUSA)
        return out
    return locs


def perguntas_jsonld(soup: BeautifulSoup) -> list[str]:
    qs = []

    def visita(no):
        if isinstance(no, list):
            for x in no:
                visita(x)
        elif isinstance(no, dict):
            if no.get("@type") == "Question" and no.get("name"):
                qs.append(str(no["name"]).strip())
            for v in no.values():
                visita(v)

    for s in soup.find_all("script", type="application/ld+json"):
        try:
            visita(json.loads(s.string or ""))
        except (ValueError, TypeError):
            continue
    return qs


OFICIAL_SUFIXOS = (".gov.pt", ".gov.br", ".jus.br", ".europa.eu", ".gov")
OFICIAL_DOMINIOS = {
    "diariodarepublica.pt", "dre.pt", "tribunalconstitucional.pt",
    "parlamento.pt", "presidencia.pt",
}


def dominio(url: str) -> str:
    d = (urlparse(url).netloc or "").lower().split(":")[0]
    return d[4:] if d.startswith("www.") else d


def eh_oficial(d: str) -> bool:
    return d in OFICIAL_DOMINIOS or d.endswith(OFICIAL_SUFIXOS)


def links_externos(soup: BeautifulSoup, host: str) -> tuple[list[str], list[str]]:
    oficiais, outros = [], []
    for a in soup.find_all("a", href=True):
        href = urldefrag(a["href"].strip())[0]
        if not href.startswith(("http://", "https://")):
            continue
        d = dominio(href)
        if not d or d == host:
            continue
        ancora = " ".join(a.get_text(" ", strip=True).split())[:80]
        item = f"{href} [{ancora}]" if ancora else href
        (oficiais if eh_oficial(d) else outros).append(item)
    return list(dict.fromkeys(oficiais)), list(dict.fromkeys(outros))


def meta(soup: BeautifulSoup, *chaves: str) -> str:
    for c in chaves:
        t = soup.find("meta", attrs={"name": c}) or soup.find("meta", attrs={"property": c})
        if t and t.get("content"):
            return " ".join(t["content"].split())
    return ""


def datas_jsonld(soup: BeautifulSoup) -> tuple[str, str, str]:
    achados = {"datePublished": "", "dateModified": "", "author": ""}

    def visita(no):
        if isinstance(no, list):
            for x in no:
                visita(x)
        elif isinstance(no, dict):
            for k in achados:
                v = no.get(k)
                if isinstance(v, dict):
                    v = v.get("name")
                if v and not achados[k]:
                    achados[k] = str(v)
            for v in no.values():
                visita(v)

    for s in soup.find_all("script", type="application/ld+json"):
        try:
            visita(json.loads(s.string or ""))
        except (ValueError, TypeError):
            continue
    return achados["datePublished"], achados["dateModified"], achados["author"]


def estrutura(html: str, host: str = "") -> dict:
    soup = BeautifulSoup(html, "html.parser")
    titulo = soup.title.get_text(strip=True) if soup.title else ""
    h1 = " | ".join(h.get_text(" ", strip=True) for h in soup.find_all("h1"))
    subs = [h.get_text(" ", strip=True) for h in soup.find_all(["h2", "h3"])]
    perguntas = [t for t in subs if t.endswith("?")] + perguntas_jsonld(soup)
    perguntas = list(dict.fromkeys(perguntas))
    of, ou = links_externos(soup, host)
    pub, mod, autor = datas_jsonld(soup)
    corpo = soup.find("article") or soup.find("main") or soup.body or soup
    palavras = len(corpo.get_text(" ", strip=True).split())  # só o número; o texto não é guardado
    canon = soup.find("link", rel="canonical")
    return {
        "meta_description": meta(soup, "description", "og:description")[:300],
        "meta_keywords": meta(soup, "keywords"),
        "canonical": canon["href"] if canon and canon.get("href") else "",
        "data_publicacao": pub or meta(soup, "article:published_time"),
        "data_modificacao": mod or meta(soup, "article:modified_time"),
        "autor": autor or meta(soup, "author"),
        "palavras": palavras,
        "titulo": titulo,
        "h1": h1,
        "cabecalhos": " | ".join(subs),
        "perguntas": " | ".join(perguntas),
        "links_oficiais": " | ".join(of),
        "links_outros": " | ".join(ou),
    }


async def main(sitemap: str, saida: str, limite: int) -> None:
    host = urlparse(sitemap)
    rp = urllib.robotparser.RobotFileParser()
    rp.set_url(f"{host.scheme}://{host.netloc}/robots.txt")
    rp.read()

    urls = []
    for sm in sitemap.replace(",", " ").split():
        urls += urls_do_sitemap(sm)
        time.sleep(PAUSA)
    urls = list(dict.fromkeys(urls))
    if limite:
        urls = urls[:limite]
    print(f"{len(urls)} URLs no sitemap", flush=True)

    campos = ["url", "estado", "titulo", "h1", "cabecalhos", "perguntas",
              "meta_description", "meta_keywords", "canonical", "data_publicacao", "data_modificacao",
              "autor", "palavras", "links_oficiais", "links_outros"]
    host_site = dominio(sitemap.replace(",", " ").split()[0])
    cfg = CrawlerRunConfig(verbose=False)
    with open(saida, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=campos)
        w.writeheader()
        async with AsyncWebCrawler() as crawler:
            for i, u in enumerate(urls, 1):
                linha = dict.fromkeys(campos, ""); linha["url"] = u
                if not rp.can_fetch(UA, u):
                    linha["estado"] = "bloqueado_robots"
                else:
                    try:
                        r = await crawler.arun(url=u, config=cfg)
                        if r.success and r.html:
                            linha.update(estrutura(r.html, host_site))
                            linha["estado"] = "ok"
                        else:
                            linha["estado"] = f"erro_{r.status_code or 'desconhecido'}"
                    except Exception as e:  # noqa: BLE001
                        linha["estado"] = f"erro_{type(e).__name__}"
                w.writerow(linha)
                f.flush()
                if i % 25 == 0:
                    print(f"{i}/{len(urls)}", flush=True)
                await asyncio.sleep(PAUSA)


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    asyncio.run(main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 0))
