"""Relatório de lacunas: o que a concorrência trata e o nosso artigo não.

Entrada: o CSV de `extrair_estrutura.py` (só estrutura, nunca o corpo do concorrente) e um mapa
`artigo (MDX) -> URL(s) do concorrente`. Saída: relatório em Markdown por artigo.

Verificações (cada uma nasceu de uma falha real das comparações de 02/12/2026):
  1. Cabeçalhos do concorrente  -> tratado / citado / lacuna        (tema que falta)
  2. Perguntas do concorrente   -> idem, separadas                  (FAQ de decisão que falta)
  3. Termos obrigatórios        -> OK / FALTA                       (profundidade só vista no corpo)
  4. Elementos                  -> OK / FALTA                       (checklist, calculadora, teste...)
  5. Fontes oficiais            -> citadas por ele e não por nós
  6. Extensão e frescura        -> palavras e data de atualização
  7. Pesquisas reais (--gsc)    -> pesquisas nossas sem título que as trate
Sem --maximo, a execução é triagem. A porta de qualidade usa --maximo 0 com
--revisao e HTML do build. O CSV legado de respostas não substitui evidência.
Veja METODO-COTEJO-LACUNAS.md para a estrutura do registo e a execução em lote.
"""
import argparse
import csv
import json
import re
import sys
import unicodedata
from pathlib import Path
from urllib.parse import urlparse

PARADAS = set("""a o as os um uma uns umas de do da dos das em no na nos nas por para com sem sobre ao aos
e ou que se como qual quais quando onde porque porquê mais menos muito pouco ser estar ter tem tenho
posso pode precisa preciso fazer faz meu minha seu sua isso este esta esse essa pedir pedido
quanto quantos entre ate apos antes depois ja nao sim tambem so mas ainda sao foi era ha dar tentar""".split())

RUIDO = re.compile(r"newsletter|assinar|relacionad|continuar lendo|mais lidas|institucional|comece agora|"
                   r"nao perca|orcamento em|solicitar sua|redes sociais|^portugal$|^brasil$", re.I)
PESQUISA_TRATADA = 0.5  # fração dos termos da pesquisa que tem de estar nos títulos nossos


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s.lower())
    return "".join(c for c in s if not unicodedata.combining(c))


def radical(t: str) -> str:
    """Radical grosseiro: tira plural e usa os 6 primeiros caracteres (apostila/apostilada/apostilar)."""
    for suf, sub in (("oes", "ao"), ("aes", "ao"), ("ais", "al"), ("es", ""), ("s", "")):
        if t.endswith(suf) and len(t) - len(suf) >= 4:
            t = t[: -len(suf)] + sub
            break
    return t[:6]


def termos(texto: str) -> set[str]:
    return {radical(t) for t in re.findall(r"[a-z0-9]+", norm(texto)) if len(t) > 2 and t not in PARADAS}


def ler_mdx(caminho: Path) -> dict:
    texto = caminho.read_text(encoding="utf-8")
    titulos, perguntas = [], []
    for linha in texto.splitlines():
        l = linha.strip()
        if l.startswith("#"):
            titulos.append(l.lstrip("# ").strip())
        elif l.startswith("**") and l.endswith("**") and "?" in l:
            perguntas.append(l.strip("*"))
        elif l.startswith(("title:", "h1:", "description:")):
            titulos.append(l.split(":", 1)[1].strip().strip('"'))
        elif re.match(r"-?\s*q:", l):
            perguntas.append(l.split(":", 1)[1].strip().strip('"'))
    m = re.search(r"date_modified:\s*\"?([0-9-]+)", texto)
    corpo = re.sub(r"^---.*?---", "", texto, flags=re.S)
    return {"texto": texto, "titulos": titulos + perguntas, "perguntas": perguntas,
            "palavras": len(corpo.split()), "modificado": m.group(1) if m else ""}


def itens(linha: dict, *campos: str) -> list[str]:
    out = []
    for c in campos:
        out += [x.strip() for x in (linha.get(c) or "").split("|") if x.strip()]
    return list(dict.fromkeys(out))


def classificar(nosso: dict, lista: list[str]) -> list[tuple[str, str]]:
    t_all, t_tit = termos(nosso["texto"]), termos(" ".join(nosso["titulos"]))
    out = []
    for item in lista:
        t = termos(item)
        if len(t) < 2 or RUIDO.search(norm(item)):
            continue  # cabeçalho genérico ou de layout (newsletter, relacionados...)
        c_tit, c_txt = len(t & t_tit) / len(t), len(t & t_all) / len(t)
        out.append((item, "tratado" if c_tit >= 0.5 else "citado" if c_txt >= 0.6 else "lacuna"))
    return out


def chave_link(url: str) -> str:
    u = url.strip().split()[0]
    if "://" not in u:
        u = "https://" + u
    p = urlparse(u)
    return (p.netloc.replace("www.", "") + p.path).rstrip("/").lower()


def links_em_falta(linha: dict, texto: str) -> list[str]:
    t = texto.lower()
    falta = []
    vistos = set()
    for l in itens(linha, "links_oficiais"):
        k = chave_link(l)
        if k in vistos:
            continue
        vistos.add(k)
        host_path = "/".join(k.split("/")[:2])  # domínio + 1.º segmento
        if k not in t and host_path not in t:
            falta.append(k)
    return falta


def ler_gsc(caminho: str) -> list[tuple[str, int, float]]:
    out = []
    for r in csv.reader(open(caminho, encoding="utf-8")):
        try:
            out.append((r[0], int(r[1]), float(str(r[2]).replace(",", "."))))
        except (ValueError, IndexError):
            continue
    return out


def presente(expr: str, n: str) -> bool:
    """'a|b|c' = qualquer uma das alternativas (ex.: retificação|corrigir)."""
    return any(norm(x.strip()) in n for x in expr.split("|") if x.strip())


def lista(titulo: str, itens_: list[str]) -> list[str]:
    return [f"**{titulo}**", ""] + [f"- {i}" for i in itens_] + [""] if itens_ else []


def texto_renderizado(caminho: str) -> str:
    from bs4 import BeautifulSoup
    return BeautifulSoup(open(caminho, encoding="utf-8").read(), "html.parser").get_text(" ", strip=True)


def html_bruto(caminho: str) -> str:
    return open(caminho, encoding="utf-8").read() if caminho else ""


def ler_respostas(caminho: str) -> list[dict]:
    return list(csv.DictReader(open(caminho, encoding="utf-8"))) if caminho else []


RESOLVIDA = {"direta", "via_link", "nao_aplicavel"}


def estado_resposta(pergunta: str, respostas: list[dict], artigo: str) -> tuple[str, dict]:
    """Casa a pergunta do concorrente com uma linha do registo: texto igual, ou Jaccard dos termos ≥ 0,7
    (termos genéricos como «cidadania portuguesa 2026» não bastam para casar perguntas diferentes)."""
    t = termos(pergunta)
    melhor, escolhida = 0.0, None
    for r in respostas:
        if r.get("artigo", artigo) not in (artigo, Path(artigo).name, ""):
            continue
        if norm(r["pergunta"]).strip() == norm(pergunta).strip():
            melhor, escolhida = 1.0, r
            break
        tr = termos(r["pergunta"])
        j = len(t & tr) / len(t | tr) if t | tr else 0.0
        if j > melhor:
            melhor, escolhida = j, r
    if escolhida is None or melhor < 0.7:
        return "sem_registo", {}
    tipo = (escolhida.get("tipo") or "").strip()
    if tipo in RESOLVIDA and not (escolhida.get("fonte") or "").strip():
        return "sem_fonte", escolhida
    return tipo or "sem_registo", escolhida


PROMESSAS = re.compile(r"garantid|garantimos|garantia de (aprova|resultado|prazo)|100 ?%|sem risco|aprova[cç][aã]o (certa|garantida)|"
                       r"fonte [uú]nica|o melhor|a melhor|n[uú]mero 1|l[ií]der de mercado|sem erros?\b", re.I)


def higiene(artigo: Path, html: str, bruto: str) -> tuple[list[str], int]:
    """Verificações que não dependem da concorrente: o que os 14 agentes e o GPT só viram à mão."""
    md, falhas = ["**Higiene do artigo (independente do concorrente):**", ""], 0

    # 1. marcadores por resolver
    toks = sorted(set(re.findall(r"\{\{[^}]+\}\}", bruto)))
    if html:
        sobra = sorted(set(re.findall(r"\{\{[^}]+\}\}", html)))
        md.append(f"- {'FALHA' if sobra else 'OK   '} marcadores {{{{...}}}} por resolver na página renderizada: {len(sobra)}"
                  + (f" ({', '.join(sobra[:5])})" if sobra else ""))
        falhas += len(sobra)
    else:
        md.append(f"- AVISO {len(toks)} marcadores {{{{...}}}} no MDX; sem --pagina não se sabe se resolvem")

    # 2. Compara os nomes e a ordem da FAQ renderizada com o JSON-LD.
    if html:
        from bs4 import BeautifulSoup
        soup = BeautifulSoup(html, "html.parser")
        faq_visivel, faq_ld = [], []
        for h2 in soup.select("main h2"):
            if norm(h2.get_text(" ", strip=True)) != "perguntas frequentes":
                continue
            for item in h2.find_next_siblings():
                if item.name in {"h1", "h2"}:
                    break
                if item.name in {"h3", "h4"}:
                    faq_visivel.append(item.get_text(" ", strip=True))
                elif item.name == "p":
                    pergunta = item.find("strong", recursive=False)
                    if pergunta and pergunta.get_text(" ", strip=True).endswith("?"):
                        faq_visivel.append(pergunta.get_text(" ", strip=True))
                elif item.name == "div":
                    pergunta = item.find("h3")
                    if pergunta:
                        faq_visivel.append(pergunta.get_text(" ", strip=True))
        for script in soup.select('script[type="application/ld+json"]'):
            try:
                dados = json.loads(script.string or "")
            except ValueError:
                continue
            itens_ld = dados if isinstance(dados, list) else dados.get("@graph", [dados]) if isinstance(dados, dict) else []
            for item in itens_ld:
                if isinstance(item, dict) and item.get("@type") == "FAQPage":
                    faq_ld.extend(q.get("name", "") for q in item.get("mainEntity", []) if isinstance(q, dict))
        ok = [" ".join(q.split()) for q in faq_visivel] == [" ".join(q.split()) for q in faq_ld]
        md.append(f"- {'OK   ' if ok else 'FALHA'} FAQ visível: {len(faq_visivel)} perguntas; "
                  f"FAQPage no JSON-LD: {len(faq_ld)} (texto e ordem)")
        falhas += not ok
    else:
        md.append("- AVISO sem HTML, FAQ visível e FAQPage por conferir")

    # 3. links internos que não existem
    conteudo = next((p for p in artigo.parents if p.name == "content"), None)
    raiz = conteudo.parent if conteudo else artigo.parent.parent.parent
    app, pub = raiz / "app", raiz / "public"
    slugs_dinamicos = set()
    for f in (raiz / "content").glob("*.ts"):
        slugs_dinamicos |= set(re.findall(r"slug:\s*['\"]([\w-]+)['\"]", f.read_text(encoding="utf-8")))

    def existe(alvo: str) -> bool:
        if alvo == "/":
            return True
        partes = alvo.strip("/").split("/")
        if alvo.startswith("/blog/"):
            return ((conteudo / "blog" if conteudo else artigo.parent) / f"{partes[1]}.mdx").is_file()
        if alvo.lower().endswith((".pdf", ".png", ".jpg", ".svg", ".webp", ".txt")):
            return (pub / alvo.strip("/")).is_file()
        if (app / "/".join(partes)).is_dir():
            return True
        pai = app / "/".join(partes[:-1])  # rota dinâmica [slug] com o slug definido nos dados
        return len(partes) > 1 and (pai / "[slug]").is_dir() and partes[-1] in slugs_dinamicos

    quebrados = [a for a in sorted(set(re.findall(r"\]\((/[^)\s#]*)", bruto))) if not existe(a)]
    md.append(f"- {'FALHA' if quebrados else 'OK   '} links internos sem destino: {len(quebrados)}"
              + (f" ({', '.join(quebrados[:6])})" if quebrados else ""))
    falhas += len(quebrados)

    # 4. promessas e claims de posicionamento sem suporte
    achados = []
    corpo = bruto
    primeira_linha = 1
    if bruto.startswith("---\n"):
        fim = bruto.find("\n---\n", 4)
        if fim != -1:
            corpo = bruto[fim + 5:]
            primeira_linha = bruto[:fim + 5].count("\n") + 1
    # unique_promise e outros campos internos não são texto publicado.
    for i, linha in enumerate(corpo.splitlines(), primeira_linha):
        if linha.lstrip().startswith("<"):
            continue
        for mm in PROMESSAS.finditer(linha):
            achados.append(f"l.{i}: «{mm.group(0)}»")
    md.append(f"- {'REVER ' if achados else 'OK   '} promessas ou claims de posicionamento: {len(achados)}"
              + (f" ({'; '.join(achados[:6])})" if achados else "") + (" (cada um tem de ser justificado)" if achados else ""))
    falhas += len(achados)
    md.append("")
    return md, falhas


def relatorio(artigo: Path, linhas: list[dict], termos_obr: list[str], elementos: list[str],
              gsc: list[tuple[str, int, float]], renderizado: str = "", respostas: list[dict] | None = None,
              renderizado_html: str = "", *, revisao_estrita: bool = False) -> tuple[str, int]:
    nosso = ler_mdx(artigo)
    md, falhas = [f"## {artigo.name}", ""], 0
    n = norm(nosso["texto"] + " " + renderizado)
    for l in linhas:
        cab = classificar(nosso, itens(l, "h1", "cabecalhos"))
        per = classificar(nosso, itens(l, "perguntas"))
        lac_c = [i for i, e in cab if e == "lacuna"]
        lac_p = [i for i, e in per if e == "lacuna"]
        cit = [i for i, e in cab + per if e == "citado"]
        md += [f"### Concorrente: {l['url']}", ""]
        pal = str(l.get("palavras", "")).replace("~", "")
        extensao = f"nós {nosso['palavras']} palavras" + (f", ele {pal}" if pal.isdigit() else "")
        md += [f"Extensão: {extensao}. Atualizado: nós {nosso['modificado'] or '?'}, "
               f"ele {l.get('data_modificacao') or '?'}.", ""]
        md += [f"Cabeçalhos: {sum(e == 'tratado' for _, e in cab)} tratados, "
               f"{sum(e == 'citado' for _, e in cab)} só citados, **{len(lac_c)} lacunas**. "
               f"Perguntas: {sum(e == 'tratado' for _, e in per)} tratadas, "
               f"{sum(e == 'citado' for _, e in per)} só citadas, **{len(lac_p)} lacunas**.", ""]
        md += lista("Lacunas de tema (cabeçalhos):", lac_c) + lista("Lacunas de FAQ (perguntas):", lac_p)
        if respostas is not None:
            md += ["**Respostas às perguntas dele (o vocabulário não prova resposta; só o registo prova):**", ""]
            for q, _ in per:
                est_r, reg = estado_resposta(q, respostas, str(artigo))
                onde = reg.get("resposta_em", "") if reg else ""
                ok = est_r in RESOLVIDA
                md.append(f"- {'OK   ' if ok else 'ABERTA'} [{est_r}] {q}" + (f" → {onde}" if onde else ""))
                falhas += 0 if ok else 1
            md.append("")
        md += lista("Só citados (rever se a resposta existe):", cit)
        falta_l = links_em_falta(l, nosso["texto"])
        md += lista("Fontes oficiais que ele cita e nós não:", falta_l)
        if not revisao_estrita:
            falhas += len(lac_c) + (len(lac_p) if respostas is None else 0) + len(falta_l)
    if termos_obr:
        md += ["**Termos obrigatórios (lidos por uma pessoa no corpo do concorrente):**", ""]
        res = [(t, presente(t, n)) for t in termos_obr]
        md += [f"- {'OK   ' if ok else 'FALTA'} {t}" for t, ok in res] + [""]
        if not revisao_estrita:
            falhas += sum(not ok for _, ok in res)
    if elementos:
        md += ["**Elementos que ele tem (checklist, calculadora, teste, sumário...):**", ""]
        texto_elementos = norm(renderizado) if revisao_estrita else n
        res = [(e, presente(e, texto_elementos)) for e in elementos]
        md += [f"- {'OK   ' if ok else 'FALTA'} {e}" for e, ok in res] + [""]
        falhas += sum(not ok for _, ok in res)
    if gsc:
        t_tit = termos(" ".join(nosso["titulos"]))
        sem = [(q, i, p) for q, i, p in gsc if len(termos(q)) >= 2 and len(termos(q) & t_tit) / len(termos(q)) < PESQUISA_TRATADA]
        md += ["**Pesquisas reais sem título nosso que as trate (impressões, posição):**", ""]
        md += [f"- {q} ({i}, pos. {p:g})" for q, i, p in sorted(sem, key=lambda x: -x[1])[:15]] + [""]
    h_md, h_f = higiene(artigo, renderizado_html, artigo.read_text(encoding="utf-8"))
    md += h_md
    falhas += h_f
    if revisao_estrita:
        md += ["As coincidências lexicais e os links do concorrente acima servem de triagem.", ""]
        return "\n".join(md), falhas
    md += ["**Passos humanos obrigatórios (não automatizáveis):**", "",
           "- [ ] Cada lacuna aceite tem fonte primária (lei, RERN, portal oficial) antes de entrar.",
           "- [ ] Nada copiado do concorrente; só a pergunta, nunca a resposta.",
           "- [ ] Pontos que a concorrência também não responde marcados como oportunidade.",
           "- [ ] Valores, prazos e normas datados e conferidos na fonte.",
           "- [ ] Dúvida jurídica nova registada em DUVIDAS.md, sem repetir as já validadas.",
           f"- [ ] Falhas automáticas deste artigo: {falhas}. Zero, ou cada uma justificada no PR.", ""]
    return "\n".join(md), falhas


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--csv", required=True, help="saída de extrair_estrutura.py")
    ap.add_argument("--mapa", help="CSV com colunas artigo,url_concorrente")
    ap.add_argument("--artigo")
    ap.add_argument("--url", action="append", default=[])
    ap.add_argument("--termos", help="termos obrigatórios separados por ';'")
    ap.add_argument("--elementos", help="elementos obrigatórios separados por ';' (ex.: checklist;calculadora;teste)")
    ap.add_argument("--gsc", help="CSV do Search Console: pesquisa,impressões,posição")
    ap.add_argument("--pagina", help="HTML renderizado do nosso artigo (out/ do next build) para conferir elementos")
    ap.add_argument("--revisao", help="JSON de evidências editoriais por artigo e URL do concorrente")
    ap.add_argument("--html-dir", help="raiz do HTML do build, para lotes e destinos internos")
    ap.add_argument("--respostas", help="CSV artigo,pergunta,resposta_em,tipo,fonte: tipo=direta|via_link|parcial|ausente|nao_aplicavel")
    ap.add_argument("--permitir-ausentes", action="store_true", help="não falhar se uma URL faltar no CSV")
    ap.add_argument("--maximo", type=int, help="falhas toleráveis; acima disto o código de saída é 1")
    ap.add_argument("--saida", default="-")
    a = ap.parse_args()
    estrita = a.maximo is not None
    if estrita and (a.maximo != 0 or not a.revisao or not a.html_dir or a.permitir_ausentes or a.respostas):
        ap.error("a revisão exige --maximo 0, --revisao e --html-dir; não aceita o CSV legado nem URLs ausentes")
    if a.revisao and not estrita:
        ap.error("--revisao exige --maximo 0")
    if estrita:
        from evidencias import Pagina, avaliar, caminho_html, decisao_final, ler_revisoes, rota_mdx, url_concorrente
        try:
            revisoes = ler_revisoes(a.revisao)
        except (OSError, ValueError) as exc:
            ap.error(str(exc))

    est = {r["url"].rstrip("/"): r for r in csv.DictReader(open(a.csv, encoding="utf-8")) if r.get("estado") == "ok"}
    pares: dict[str, list[str]] = {}
    if a.mapa:
        for r in csv.DictReader(open(a.mapa, encoding="utf-8")):
            pares.setdefault(r["artigo"], []).append(r["url_concorrente"].rstrip("/"))
    if a.artigo:
        pares.setdefault(a.artigo, []).extend(u.rstrip("/") for u in a.url)
    lista_t = [t.strip() for t in (a.termos or "").split(";") if t.strip()]
    lista_e = [t.strip() for t in (a.elementos or "").split(";") if t.strip()]
    gsc = ler_gsc(a.gsc) if a.gsc else []
    partes, total, ausentes = [], 0, 0
    if a.pagina and len(pares) != 1:
        ap.error("--pagina só pode ser usada para um artigo; em lote use --html-dir")
    if estrita and not all(url_concorrente(u) for urls in pares.values() for u in urls):
        ap.error("a referência da revisão é a página HTTPS do blog da Cidadania e Visto")
    if estrita:
        from functools import lru_cache

        @lru_cache(maxsize=12)
        def carregar(rota):
            caminho = html_explicito.get(rota) or caminho_html(a.html_dir, rota)
            return Pagina(caminho, rota)

        html_explicito = {}

    respostas = ler_respostas(a.respostas) if a.respostas else None
    for artigo, urls in pares.items():
        urls = list(dict.fromkeys(urls))
        linhas = [est[u] for u in urls if u in est]
        for u in urls:
            if u not in est:
                ausentes += 1
                print(f"ERRO: {u} não está no CSV (ou a extração não está 'ok'): nada foi comparado", file=sys.stderr)
        if not linhas:
            continue
        try:
            if estrita:
                rota = rota_mdx(Path(artigo))
                if a.pagina:
                    html_explicito[rota] = a.pagina
                pagina = carregar(rota)
                renderizado, html = pagina.texto, pagina.html
            else:
                renderizado = texto_renderizado(a.pagina) if a.pagina else ""
                html = html_bruto(a.pagina)
            texto, falhas = relatorio(Path(artigo), linhas, lista_t, lista_e, gsc, renderizado, respostas, html,
                                      revisao_estrita=estrita)
        except (OSError, ValueError) as exc:
            ap.error(str(exc))
        partes.append(texto)
        falhas_artigo = falhas
        if estrita:
            ganhos, decisoes = set(), []
            for linha in linhas:
                url = linha["url"].rstrip("/")
                revisao = revisoes.get((artigo, url))
                if revisao is None:
                    partes.append(f"- ABERTA · Sem revisão documentada de {artigo} contra {url}\n")
                    falhas_artigo += 1
                    continue
                if "decisao_final" in revisao:
                    decisoes.append(revisao["decisao_final"])
                resultado, falhas, ganhos_parciais = avaliar(revisao, itens(linha, "perguntas"), rota, carregar)
                partes.append("\n".join(resultado))
                falhas_artigo += falhas
                ganhos.update(ganhos_parciais)
            resultado, falhas = decisao_final(decisoes, ganhos, falhas_artigo or len(linhas) != len(urls))
            partes.append("\n".join(resultado))
            falhas_artigo += falhas
        total += falhas_artigo
    modo = f"Revisão por evidências · {total} ocorrência(s)" if estrita else "Triagem · não aprova a revisão editorial"
    saida = f"# Relatório de lacunas\n\n{modo}\n\n" + "\n".join(partes)
    if a.saida == "-":
        print(saida)
    else:
        Path(a.saida).write_text(saida, encoding="utf-8")
    if ausentes and not a.permitir_ausentes:
        print(f"FALHA: {ausentes} URL(s) sem extração; o zero não vale", file=sys.stderr)
        return 2
    if not partes:
        print("FALHA: nenhuma página comparada", file=sys.stderr)
        return 2
    if a.maximo is not None and total > a.maximo:
        print(f"FALHA: {total} falhas (máximo {a.maximo})", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
