"""Relatório de lacunas: o que a concorrência trata (cabeçalhos e perguntas) e o nosso artigo não.

Entrada: o CSV de `extrair_estrutura.py` (só estrutura, nunca o corpo do concorrente) e um mapa
`artigo (MDX) -> URL(s) do concorrente`. Saída: relatório em Markdown por artigo.

Uso:
  python lacunas.py --csv estrutura.csv --mapa mapa-artigos.csv --saida relatorio.md  (sem --termos)
  python lacunas.py --csv estrutura.csv --artigo next-app/content/blog/x.mdx --url https://... [--url ...]

Limite assumido: compara vocabulário (termos de conteúdo), não o sentido. Uma lacuna "tratado"
só diz que o tema aparece num título nosso; não diz que a resposta é boa. A leitura da resposta
e a fonte primária continuam a ser passos humanos (ver METODO-COTEJO-LACUNAS.md).
"""
import argparse
import csv
import re
import sys
import unicodedata
from pathlib import Path

PARADAS = set("""a o as os um uma uns umas de do da dos das em no na nos nas por para com sem sobre ao aos
e ou que se como qual quais quando onde porque porquê mais menos muito pouco ser estar ter tem tenho
posso pode precisa preciso preciso fazer faz meu minha seu sua isso este esta esse essa pedir pedido
quanto quantos entre ate apos antes depois ja nao sim tambem so mas ainda sao foi era ha""".split())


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


def ler_mdx(caminho: Path) -> tuple[str, list[str]]:
    """Devolve (texto completo, lista de títulos e perguntas do artigo)."""
    texto = caminho.read_text(encoding="utf-8")
    titulos = []
    for linha in texto.splitlines():
        l = linha.strip()
        if l.startswith("#"):
            titulos.append(l.lstrip("# ").strip())
        elif l.startswith("**") and l.endswith("**") and "?" in l:
            titulos.append(l.strip("*"))
        elif l.startswith(("title:", "h1:", "description:")):
            titulos.append(l.split(":", 1)[1].strip().strip('"'))
        elif l.startswith("- q:") or l.startswith("q:"):
            titulos.append(l.split(":", 1)[1].strip().strip('"'))
    return texto, titulos


def itens_concorrente(linha: dict) -> list[str]:
    itens = []
    for campo in ("h1", "cabecalhos", "perguntas"):
        itens += [x.strip() for x in (linha.get(campo) or "").split("|") if x.strip()]
    return list(dict.fromkeys(itens))


def comparar(texto: str, titulos: list[str], itens: list[str]) -> list[tuple[str, str, float, float]]:
    t_all, t_tit = termos(texto), termos(" ".join(titulos))
    out = []
    for item in itens:
        t = termos(item)
        if len(t) < 2:
            out.append((item, "ignorado", 0, 0))
            continue
        c_txt, c_tit = len(t & t_all) / len(t), len(t & t_tit) / len(t)
        estado = "tratado" if c_tit >= 0.5 else "citado" if c_txt >= 0.6 else "lacuna"
        out.append((item, estado, c_txt, c_tit))
    return out


def relatorio(artigo: Path, linhas: list[dict], obrigatorios: list[str] | None = None) -> str:
    texto, titulos = ler_mdx(artigo)
    md = [f"## {artigo.name}", ""]
    termos_ausentes: dict[str, int] = {}
    for l in linhas:
        itens = itens_concorrente(l)
        res = comparar(texto, titulos, itens)
        pal = l.get("palavras", "?")
        md += [f"### Concorrente: {l['url']} ({pal} palavras)", ""]
        lacunas = [r for r in res if r[1] == "lacuna"]
        citados = [r for r in res if r[1] == "citado"]
        tratados = [r for r in res if r[1] == "tratado"]
        md += [f"Itens comparados: {len([r for r in res if r[1] != 'ignorado'])}. "
               f"Tratados num título nosso: {len(tratados)}. Só citados no texto: {len(citados)}. "
               f"**Lacunas: {len(lacunas)}.**", ""]
        if lacunas:
            md += ["**Lacunas (o concorrente trata, nós não):**", ""] + [f"- {r[0]}" for r in lacunas] + [""]
        if citados:
            md += ["**Só citados (rever se a resposta existe):**", ""] + [f"- {r[0]}" for r in citados] + [""]
        for r in lacunas:
            for t in termos(r[0]) - termos(texto):
                termos_ausentes[t] = termos_ausentes.get(t, 0) + 1
        md += [f"Fontes oficiais que ele cita: {l.get('links_oficiais') or '(nenhuma)'}", ""]
    if termos_ausentes:
        top = sorted(termos_ausentes.items(), key=lambda x: -x[1])[:15]
        md += ["**Termos que ele usa nas lacunas e o nosso texto não tem:** " +
               ", ".join(t for t, _ in top), ""]
    if obrigatorios:
        n = norm(texto)
        md += ["**Termos obrigatórios (lidos no corpo do concorrente por uma pessoa):**", ""]
        md += [f"- {'OK    ' if norm(t) in n else 'FALTA '} {t}" for t in obrigatorios] + [""]
    md += ["**Passos humanos obrigatórios (não automatizáveis):**", "",
           "- [ ] Cada lacuna aceite tem fonte primária (lei, RERN, portal oficial) antes de entrar.",
           "- [ ] Nada copiado do concorrente; só a pergunta, nunca a resposta.",
           "- [ ] Pontos que a concorrência também não responde marcados como oportunidade.",
           "- [ ] Valores, prazos e normas datados e conferidos na fonte.",
           "- [ ] Dúvida jurídica nova registada em DUVIDAS.md, sem repetir as já validadas.", ""]
    return "\n".join(md)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--csv", required=True, help="saída de extrair_estrutura.py")
    ap.add_argument("--mapa", help="CSV com colunas artigo,url_concorrente")
    ap.add_argument("--artigo")
    ap.add_argument("--url", action="append", default=[])
    ap.add_argument("--termos", help="termos obrigatórios separados por ';' (profundidade que só se vê lendo o corpo)")
    ap.add_argument("--saida", default="-")
    a = ap.parse_args()

    est = {r["url"].rstrip("/"): r for r in csv.DictReader(open(a.csv, encoding="utf-8")) if r.get("estado") == "ok"}
    pares: dict[str, list[str]] = {}
    if a.mapa:
        for r in csv.DictReader(open(a.mapa, encoding="utf-8")):
            pares.setdefault(r["artigo"], []).append(r["url_concorrente"].rstrip("/"))
    if a.artigo:
        pares.setdefault(a.artigo, []).extend(u.rstrip("/") for u in a.url)
    partes = []
    for artigo, urls in pares.items():
        linhas = [est[u] for u in urls if u in est]
        for u in urls:
            if u not in est:
                print(f"AVISO: {u} não está no CSV (ou não está 'ok')", file=sys.stderr)
        if linhas:
            partes.append(relatorio(Path(artigo), linhas, [t.strip() for t in (a.termos or "").split(";") if t.strip()]))
    saida = "# Relatório de lacunas\n\n" + "\n".join(partes)
    if a.saida == "-":
        print(saida)
    else:
        Path(a.saida).write_text(saida, encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
