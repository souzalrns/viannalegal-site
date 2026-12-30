"""Ensaio com tema fictício: do tema aprovado à prévia pronta para revisão. NADA é publicado.

Uso: python3 ensaio.py            (o network-agents-setup ao lado deste repositório, ou em REDE=<caminho>)

Usa o motor e o comando de publicação que já existem na rede. O trabalho dos agentes é feito aqui por
regras fixas (sem IA), a base de conhecimento é falsa e o envio está sempre em simulação.
"""
import hashlib, html, json, os, pathlib, re, shutil, sys, uuid
from datetime import datetime, timezone

import httpx

AQUI = pathlib.Path(__file__).resolve().parent
REDE = pathlib.Path(os.environ.get("REDE", AQUI.parents[4] / "network-agents-setup")).resolve()
sys.path[:0] = [str(REDE / "runner"), str(AQUI.parent), str(AQUI)]
os.environ["PLAN_RUNNER_SKILLS_OFFLINE"] = "1"
for chave in ("POSTIZ_API_URL", "POSTIZ_API_KEY", "GEMINI_API_KEY", "MCP_API_KEY", "SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"):
    os.environ.pop(chave, None)  # o ensaio nunca tem com que publicar nem gastar

from plan_runner import knowledge_wiring, postiz  # noqa: E402
from plan_runner.engine import resume_run, run_plan  # noqa: E402
import gerar  # noqa: E402
import medicao  # noqa: E402

AGORA = datetime(2027, 1, 4, 9, tzinfo=timezone.utc)  # hora fixa: o ensaio dá sempre o mesmo resultado
APROVADOR = "APROVADOR DE TESTE (script). Não é a Dra. Kathia"
PROIBIDO = re.compile(r"garanti|100 ?%|especialista|melhor(es)? advogad|sem risco|aprovação certa|último dia|promoç", re.I)


class BaseFalsa:
    def retrieve(self, kb, query, **_):
        return [{"content": "trecho fictício do ensaio", "score": 1, "doc_id": "ensaio", "metadata": None,
                 "citation": {"source": "ensaio", "locator": "1"}}]


def sem_rede(*_, **__):
    raise AssertionError("o ensaio tentou usar a rede")


knowledge_wiring.McpKnowledge = BaseFalsa
httpx.request = sem_rede


def cartao(c):
    corpo = "".join(f"<p>{html.escape(t)}</p>" for t in c.get("texto", [])) + (gerar.item(map(html.escape, c["itens"])) if "itens" in c else "")
    return ("capa", f"<h1>{html.escape(c['titulo'])}</h1>{corpo}") if c.get("capa") else ("", f"<h2>{html.escape(c['titulo'])}</h2>{corpo}")


def textos(tema):
    """Tudo o que o público leria: legenda, texto alternativo e cartões."""
    return "\n".join([tema["legenda"], *tema["alt"], *tema["hashtags"], *(t for c in tema["cartoes"] for t in [c["titulo"], *c.get("texto", []), *c.get("itens", [])])])


def pacote(run, tema):
    """Desenha a arte com o gerador do piloto e monta o pacote no formato do `publish_package`."""
    (run / "artifacts").mkdir(exist_ok=True)
    arte = gerar.gerar({tema["id"]: (tema["etiqueta"], [cartao(c) for c in tema["cartoes"]])}, run / "artifacts", {"": "ENSAIO · não publicar"})
    nomes = [f"artifacts/{a.name}" for a in arte]
    posts = []
    for p in tema["publicacoes"]:
        ligacao = f"https://viannalegal.com.br{tema['pagina']}?utm_source={p['rede']}&utm_medium=social&utm_campaign=ensaio-ficticio"
        posts.append({**p, "legenda": tema["legenda"], "ficheiros": nomes, "alt": tema["alt"], "hashtags": tema["hashtags"],
                      "identificacoes": ["ENSAIO: não publicar"], "ligacao": ligacao, "aprovado": False,
                      "arte_sha256": [hashlib.sha256(a.read_bytes()).hexdigest() for a in arte]})
    return {"ficticio": True, "posts": posts, "fora": []}


def conformidade(tema):
    achado = PROIBIDO.search(textos(tema))
    v = [{"tema": "sem promessa, comparação ou «especialista»", "estado": "falha" if achado else "ok", "evidencia": achado.group() if achado else "nenhuma expressão proibida"},
         {"tema": "aviso de conteúdo informativo", "estado": "ok" if "Não substitui a análise do caso" in tema["legenda"] else "falha", "evidencia": "legenda"},
         {"tema": "texto alternativo em cada imagem", "estado": "ok" if len(tema["alt"]) == len(tema["cartoes"]) and all(tema["alt"]) else "falha", "evidencia": f"{len(tema['alt'])} textos, {len(tema['cartoes'])} imagens"},
         {"tema": "identificado como ensaio", "estado": "ok" if tema["ficticio"] is True and "ENSAIO" in tema["etiqueta"] else "falha", "evidencia": tema["etiqueta"]}]
    return {"veredicto": "bloqueado" if any(x["estado"] == "falha" for x in v) else "aprovado", "verificacoes": v, "rever_por_profissional": True}


def trabalhar(run, tema):
    """Faz o papel dos agentes até à próxima aprovação humana."""
    fazer = {"proposta": lambda: tema, "texto": lambda: textos(tema), "pacote": lambda: pacote(run, tema),
             "critica": lambda: {"publish_ready": True, "blockers": [], "summary": "Crítica simulada por regras fixas."},
             "conformidade": lambda: conformidade(tema)}
    while (st := json.loads((run / "status.json").read_text()))["state"] == "waiting_external":
        passo = st["paused_at_step"]
        (run / "pending_steps" / passo / "result.json").write_text(json.dumps({"ok": True, "detail": "ensaio", "artifact_content": fazer[passo]()}, ensure_ascii=False))
        resume_run(run, "approve")  # aqui só retoma: quem decide é `decidir`
    return st


def comecar(tema):
    run = REDE / "pilots" / f"run-worker-ensaio-{uuid.uuid4().hex[:8]}"
    run_plan(AQUI / "plano.yaml", mode="external", out_dir=run)
    trabalhar(run, tema)
    return run


def decidir(run, tema, decisao):
    resume_run(run, decisao)
    return trabalhar(run, tema)


def publicar_simulado(run):
    """Etapa de publicação: confere aprovação, texto e arte. Nunca envia (`send` fica desligado)."""
    prova = postiz.evidence(run)
    for p in json.loads((run / prova["package"]).read_text())["posts"]:
        for f, h in zip(p["ficheiros"], p["arte_sha256"], strict=True):
            if hashlib.sha256((run / f).read_bytes()).hexdigest() != h:
                raise postiz.PostizError(f"a arte mudou depois da aprovação: {f}")
    return postiz.dispatch(run, now=AGORA)


def ler(nome):
    return json.loads((AQUI / nome).read_text(encoding="utf-8"))


def main():
    tema, saida, registo, run = ler("tema-ficticio.json"), AQUI / "resultado", [], None
    try:
        run = comecar(tema)

        def anotar(etapa, decisao):
            try:
                pub = publicar_simulado(run)["contagens"]
            except postiz.PostizError as e:
                pub = f"bloqueada: {e}"
            registo.append({"etapa": etapa, "decisao": decisao, "por": APROVADOR if decisao == "aprovado" else None, "publicacao": pub})

        anotar("tema", "por decidir"); decidir(run, tema, "approve"); anotar("tema", "aprovado")
        anotar("conteúdo", "por decidir"); decidir(run, tema, "approve"); anotar("conteúdo", "aprovado")
        shutil.rmtree(saida, ignore_errors=True); saida.mkdir()
        for f in run.glob("artifacts/*.jpg"):
            shutil.copy(f, saida)
        for origem, nome in (("03-publicacao", "publicacao"), ("05-conformidade", "conformidade")):
            shutil.copy(run / f"artifacts/{origem}.json", saida / f"{nome}.json")
    finally:
        if run:
            shutil.rmtree(run, ignore_errors=True)
    guarda = {"ficticio": True, "autoriza_publicar": False, "enviado": 0, "etapas": registo}
    (saida / "registo.json").write_text(json.dumps(guarda, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (saida / "MEDICAO.md").write_text(medicao.relatorio(ler("medicao-ficticia.json")), encoding="utf-8")
    imagens = "\n".join(f"![{a}]({tema['id']}-{i}.jpg)\n" for i, a in enumerate(tema["alt"], 1))
    datas = "\n".join(f"- {p['rede'].capitalize()}: {p['quando'].replace('T', ' ')} ({p['fuso']})" for p in tema["publicacoes"])
    (saida / "PREVIA.md").write_text(
        f"# Prévia do ensaio · {tema['tema']}\n\n**Tema fictício. Não publicar.** Aprovado só por: {APROVADOR}.\n\n## Onde e quando (simulado)\n{datas}\n\n"
        f"## Legenda\n> " + tema["legenda"].replace("\n", "\n> ") + f"\n>\n> {' '.join(tema['hashtags'])}\n\n## Arte\n{imagens}", encoding="utf-8")
    print(json.dumps(guarda, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
