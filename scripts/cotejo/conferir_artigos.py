#!/usr/bin/env python3
"""Conferência mecânica dos artigos contra a lei (sem gastar tokens).

Lê a Lei da Nacionalidade republicada (anexo da LO 1/2026, em docs/fontes) e,
para cada .mdx de next-app/content/blog, extrai:
  - citações de artigos ("art. 6.º n.º 2 al. c)") e confere se o artigo, o n.º e a
    alínea existem na Lei, quando a citação é (ou parece ser) da Lei da Nacionalidade;
  - valores em euros e confere com os valores da ficha (RERN e taxas do IRN);
  - prazos escritos à mão ("36 meses", "5 anos"), só listados para leitura.

Não decide o que é verdade jurídica: só marca o que NÃO bate com a fonte.
Saída: docs/conferencia/achados.csv e um resumo no terminal.

Uso: python3 scripts/cotejo/conferir_artigos.py [--so ficheiro.mdx ...]
"""
from __future__ import annotations

import argparse
import csv
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
BLOG = RAIZ / "next-app" / "content" / "blog"
LO = RAIZ / "docs" / "fontes" / "lei-organica-1-2026.txt"
RERN = RAIZ / "docs" / "fontes" / "rern-regulamento-emolumentar.txt"
SAIDA = RAIZ / "docs" / "conferencia" / "achados.csv"

# Ficha: valor (€) -> origem. Cada um é conferido contra o texto do RERN abaixo.
FICHA_EUROS = {
    10: "RERN certidão simples / emolumento fixo",
    20: "RERN certidão",
    30: "RERN 4.2",
    40: "RERN 5.1",
    100: "RERN 5",
    120: "RERN 3.1 (casamento)",
    175: "RERN 2.1.1 (atribuição a maior)",
    200: "RERN 2.2.2 (incapaz)",
    250: "RERN 2.2.1 (aquisição a maior)",
    150: "RERN 2.3.1 (perda da nacionalidade)",
}

# Tabelas fora do RERN, conferidas na web em 05/12/2026 (ver docs/DUVIDAS.md, ronda 11).
# (valor, ficheiro) -> fonte. Só entram aqui valores já abertos e conferidos na fonte oficial.
FICHA_EXTERNA = {
    "passaporte": "gov.pt/servicos/pedir-o-passaporte-eletronico-portugues (Portaria 361/2023): PT €65/85/95 (+€10 casa); resto do mundo €75/110/120 (+€30 casa)",
    "cartao-cidadao": "eportugal.gov.pt/servicos/pedir-o-cartao-de-cidadao (Portaria 291/2017): PT 15/18, urgente 30/33; estrangeiro 20/23, urgente 45/48",
}
EXTERNOS_POR_ARTIGO = {
    "passaporte-portugues-como-solicitar-apos-aprovacao-da-cidadania.mdx": "passaporte",
    "primeiro-cartao-de-cidadao-portugues-brasil-portugal.mdx": "cartao-cidadao",
}

def rern_art10_alineas() -> set[str]:
    linhas = RERN.read_text(encoding="utf-8").splitlines()
    ini = next(i for i, l in enumerate(linhas) if re.match(r"^\s*Artigo 10\.º\s*$", l))
    fim = next(i for i in range(ini + 1, len(linhas)) if linhas[i].lstrip().startswith("2 - São, ainda, gratuitos"))
    return set(re.findall(r"(?m)^([a-z]{1,2})\) ", "\n".join(linhas[ini:fim])))

OUTROS = [  # (sigla, regex no contexto próximo)
    ("RN", r"Regulamento da Nacionalidade|\bRNP\b"),
    ("RERN", r"RERN|Regulamento Emolumentar"),
    ("CC", r"C[óo]digo Civil|\bCC\b"),
    ("CPA", r"\bCPA\b|Procedimento Administrativo"),
    ("CRCiv", r"Registo Civil|CRCiv"),
    ("CRP", r"Constitui[çc][ãa]o"),
    ("CP", r"C[óo]digo Penal"),
    ("CPC", r"Processo Civil|\bCPC\b"),
    ("Estrangeiros", r"Lei n\.º 23/2007|Lei de Estrangeiros"),
    ("LO1/2026", r"Lei Org[âa]nica n\.º 1/2026|LO 1/2026"),
    ("Outra", r"Lei n\.º (?!37/81)\d+/\d+|Decreto-Lei|Portaria|Conven[çc][ãa]o|Decreto|Regulamento|Diretiva|Código"),
    ("LN", r"Lei da Nacionalidade|Lei n\.º 37/81"),
]


def carregar_lei() -> dict[str, str]:
    """Devolve {'6': texto, '12-A': texto, ...} da republicação."""
    linhas = LO.read_text(encoding="utf-8").splitlines()
    ini = next(i for i, l in enumerate(linhas) if "Republicação da Lei n.º 37/81" in l)
    artigos: dict[str, list[str]] = {}
    atual = None
    for l in linhas[ini:]:
        m = re.match(r"^\s*Artigo (\d+)\.º(?:-([A-Z]))?\s*$", l)
        if m:
            atual = m.group(1) + (f"-{m.group(2)}" if m.group(2) else "")
            artigos[atual] = []
        elif atual:
            artigos[atual].append(l)
    return {k: "\n".join(v) for k, v in artigos.items()}


def tem_numero(texto: str, n: str) -> bool:
    return bool(re.search(rf"(?m)^\s*{n} - ", texto))


def tem_alinea(texto: str, a: str) -> bool:
    return bool(re.search(rf"(?m)^\s*{a}\) ", texto))


CITA = re.compile(
    r"\b[Aa]rt(?:igos?|s?\.)\s*(?P<num>\d+)\.?º(?:-(?P<let>[A-Z]))?"
    r"(?P<cauda>(?:,?\s*n\.?[ºo]s?\s*\d+(?:\.\d+)?(?:\s*(?:,|e|a)\s*\d+)*)?"
    r"(?:,?\s*(?:al[íi]neas?|al\.)\s*[a-z]\)(?:\s*(?:,|e|a|ou)\s*[a-z]\))*)?)"
)
NUMS = re.compile(r"n\.?[ºo]s?\s*(\d+)")
ALIN = re.compile(r"(?:al[íi]neas?|al\.)\s*([a-z])\)")
EURO = re.compile(r"€\s?(\d[\d.,]*)|(\d[\d.,]*)\s?(?:€|euros?)", re.I)
PRAZO = re.compile(r"\b(\d{1,3})(?:\s?a\s?(\d{1,3}))?\s+(dias|meses|anos)\b", re.I)


def contexto(txt: str, ini: int, fim: int) -> str:
    return re.sub(r"\s+", " ", txt[max(0, ini - 90): fim + 110])


def diploma(ctx_apos: str) -> str:
    for sigla, rx in OUTROS:
        if re.search(rx, ctx_apos):
            return sigla
    return "implícita"


def valor_euro(s: str) -> int | None:
    s = s.rstrip(".,")
    if re.fullmatch(r"\d{1,3}", s):
        return int(s)
    if re.fullmatch(r"\d+[.,]\d{3}", s):
        return int(re.sub(r"[.,]", "", s))
    return None  # decimais (ex. 182,91): sem correspondência na ficha


ART10: set[str] = set()


def conferir(ficheiro: Path, lei: dict[str, str]) -> list[dict]:
    txt = ficheiro.read_text(encoding="utf-8")
    corpo = re.sub(r"^---.*?---", "", txt, count=1, flags=re.S)
    achados: list[dict] = []
    nome = ficheiro.name

    implicita = False

    def add(tipo, estado, trecho, detalhe=""):
        if tipo == "artigo" and implicita and estado in ("NAO-EXISTE", "N-INEXISTENTE", "ALINEA-INEXISTENTE"):
            estado = "IMPLICITA-NAO-BATE"
            detalhe += " (diploma não indicado: provável Regulamento/RERN)"
        achados.append({"artigo": nome, "tipo": tipo, "estado": estado,
                        "trecho": trecho, "detalhe": detalhe})

    for m in CITA.finditer(corpo):
        chave = m["num"] + (f"-{m['let']}" if m["let"] else "")
        apos = re.sub(r"\s+", " ", corpo[m.end(): m.end() + 70])
        antes = re.sub(r"\s+", " ", corpo[max(0, m.start() - 40): m.start()])
        sigla = diploma(apos)
        if sigla == "implícita":  # "da Constituição" antes, "do Regulamento" depois
            for s2, rx in OUTROS[:-1]:
                if re.search(rx, antes):
                    sigla = s2
                    break
        trecho = contexto(corpo, m.start(), m.end())
        implicita = sigla == "implícita"
        if m["num"] == "10" and not m["let"] and ALIN.search(m["cauda"] or "") and (
                sigla == "RERN" or re.search(r"RERN|Emolumentar|gratuit", trecho)):
            for a in ALIN.findall(m["cauda"]):
                est = "RERN-CONFERIDA" if a in ART10 else "RERN-ALINEA-INEXISTENTE"
                add("artigo", est, trecho, f"RERN art. 10.º n.º 1 al. {a})")
            continue
        if sigla not in ("LN", "implícita"):
            continue  # outro diploma: fora do alcance do script
        if int(m["num"]) > 40 and sigla == "implícita":
            add("artigo", "VERIFICAR-DIPLOMA", trecho, f"art. {chave} > 40: não é da Lei; qual diploma?")
            continue
        if chave not in lei:
            add("artigo", "NAO-EXISTE", trecho, f"art. {chave} não existe na Lei republicada")
            continue
        cauda = m["cauda"] or ""
        if implicita:
            add("artigo", "LN-CONFERIDA-EXISTE", trecho, f"art. {chave} existe na Lei")
        for n in NUMS.findall(cauda):
            if not tem_numero(lei[chave], n):
                add("artigo", "N-INEXISTENTE", trecho, f"art. {chave} não tem n.º {n}")
        remete = re.search(r"remete|remiss|^\W*para\b", apos)
        if len(NUMS.findall(cauda)) <= 1 and not remete:
            for a in ALIN.findall(cauda):
                alvo = lei[chave]
                nn = NUMS.findall(cauda)
                if nn:  # alínea dentro do n.º indicado
                    mm = re.search(rf"(?ms)^\s*{nn[0]} - (.*?)(?=^\s*\d+ - |\Z)", alvo)
                    alvo = mm.group(1) if mm else alvo
                if not tem_alinea(alvo, a):
                    add("artigo", "ALINEA-INEXISTENTE", trecho, f"art. {chave} {cauda.strip()}: sem alínea {a})")

    for m in EURO.finditer(corpo):
        bruto = m.group(1) or m.group(2)
        v = valor_euro(bruto)
        trecho = contexto(corpo, m.start(), m.end())
        if nome in EXTERNOS_POR_ARTIGO:
            add("euro", "NA-FICHA-EXTERNA", trecho, f"€{bruto}: {FICHA_EXTERNA[EXTERNOS_POR_ARTIGO[nome]]}")
        elif v in FICHA_EUROS:
            add("euro", "NA-FICHA", trecho, f"€{v}: {FICHA_EUROS[v]}")
        else:
            add("euro", "SEM-FONTE", trecho, f"€{bruto} não consta da ficha (RERN/IRN)")

    for m in PRAZO.finditer(corpo):
        add("prazo", "LITERAL", contexto(corpo, m.start(), m.end()), m.group(0))
    return achados


def verificar_ficha() -> list[str]:
    rern = RERN.read_text(encoding="utf-8")
    erros = []
    for v in FICHA_EUROS:
        if not re.search(rf"\b{v}\b", rern):
            erros.append(f"€{v} da ficha não aparece no texto do RERN")
    return erros


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--so", nargs="*", help="nomes de ficheiros .mdx")
    a = ap.parse_args()
    for e in verificar_ficha():
        print("FICHA:", e)
    lei = carregar_lei()
    ART10.update(rern_art10_alineas())
    ficheiros = sorted(BLOG.glob("*.mdx"))
    if a.so:
        ficheiros = [f for f in ficheiros if f.name in a.so]
    todos: list[dict] = []
    for f in ficheiros:
        todos += conferir(f, lei)
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    with SAIDA.open("w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=["artigo", "tipo", "estado", "trecho", "detalhe"])
        w.writeheader()
        w.writerows(todos)
    contagem: dict[str, int] = {}
    for t in todos:
        k = f"{t['tipo']}:{t['estado']}"
        contagem[k] = contagem.get(k, 0) + 1
    print(f"{len(ficheiros)} artigos, {len(lei)} artigos da Lei carregados")
    for k, v in sorted(contagem.items()):
        print(f"  {k}: {v}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
