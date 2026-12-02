#!/usr/bin/env python3
"""Resumo estruturado de um artigo MDX, sem LLM, para revisores (agentes ou pessoas) não relerem o texto todo.

Uso: python scripts/cotejo/resumo-guia.py next-app/content/blog/<artigo>.mdx > /tmp/resumo.md
Traz: frontmatter, estrutura com n.º de linha, links oficiais e internos, frases com referência legal e perguntas/CTAs.
Quem revê só abre o artigo para conferir um ponto concreto (grep), com n.º de linha vindo daqui.
"""
import re
import sys
from pathlib import Path


def main(caminho: str) -> str:
    t = Path(caminho).read_text(encoding="utf-8")
    linhas = t.split("\n")
    fm = re.match(r"---\n(.*?)\n---", t, re.S)
    out = [f"# Resumo (gerado sem LLM)\nFicheiro: {caminho} · {len(t.split())} palavras\n\n## Frontmatter\n" + (fm.group(1)[:900] if fm else "")]
    out.append("\n## Estrutura (linha: cabeçalho)")
    out += [f"{i}: {l}" for i, l in enumerate(linhas, 1) if re.match(r"#{2,3} ", l)]
    out.append("\n## Links externos/oficiais")
    out += ["- " + u for u in sorted(set(re.findall(r"\]\((https?://[^)\s]+)\)", t)))]
    internos = sorted(set(re.findall(r"\]\((/[^)\s]*)\)", t)))
    out.append(f"\n## Links internos ({len(internos)} únicos)")
    out += ["- " + u for u in internos]
    out.append("\n## Frases com referência legal/oficial (linha: frase)")
    n = 0
    for i, l in enumerate(linhas, 1):
        for s in re.split(r"(?<=[.!?])\s+", l):
            if re.search(r"\b(art\.|artigo|Lei n|Lei Org|RERN|IRN|Regulamento|Decreto|Portaria)", s) and 30 < len(s) < 260 and n < 45:
                out.append(f"{i}: {s.strip()}")
                n += 1
    out.append("\n## Perguntas, FAQ e CTAs (linha: texto)")
    for i, l in enumerate(linhas, 1):
        c = l.strip().lstrip("#*- ").rstrip("*")
        if c.endswith("?") and len(l) < 160:
            out.append(f"{i}: {l.strip()}")
        elif re.search(r"(Fale|Solicite|Agende|Peça|contato|quiz)", l) and len(l) < 200 and "](" in l:
            out.append(f"{i}: {l.strip()[:180]}")
    return "\n".join(out)


if __name__ == "__main__":
    print(main(sys.argv[1]))
