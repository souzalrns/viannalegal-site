"""python3 -m pytest test_ensaio.py: prova os bloqueios do ensaio. Sem rede, sem IA, sem dados reais."""
import copy, shutil

import pytest

import ensaio
import medicao
from plan_runner.graph import PlanError
from plan_runner.postiz import Client, PostizError, dispatch


@pytest.fixture
def tema():
    return ensaio.ler("tema-ficticio.json")


@pytest.fixture
def comecar():
    runs = []
    yield lambda t: runs.append(ensaio.comecar(t)) or runs[-1]
    for r in runs:
        shutil.rmtree(r, ignore_errors=True)


@pytest.fixture
def aprovado(tema, comecar):
    run = comecar(tema)
    ensaio.decidir(run, tema, "approve")
    ensaio.decidir(run, tema, "approve")
    return run


def test_sem_tema_aprovado_nao_ha_texto_nem_publicacao(tema, comecar):
    run = comecar(tema)
    assert not (run / "artifacts/02-texto.md").exists() and not list(run.glob("artifacts/*.jpg"))
    with pytest.raises(PostizError):
        ensaio.publicar_simulado(run)


def test_tema_recusado_para_tudo(tema, comecar):
    run = comecar(tema)
    assert ensaio.decidir(run, tema, "reject")["state"] == "rejected"
    assert not (run / "artifacts/02-texto.md").exists()
    with pytest.raises(PlanError):
        ensaio.resume_run(run, "approve")


@pytest.mark.parametrize("decisao", [None, "reject"])
def test_conteudo_sem_aprovacao_nao_publica(tema, comecar, decisao):
    run = comecar(tema)
    ensaio.decidir(run, tema, "approve")
    if decisao:
        ensaio.decidir(run, tema, decisao)
    with pytest.raises(PostizError, match="sem aprovação humana"):
        ensaio.publicar_simulado(run)


def test_aprovado_so_simula(aprovado):
    r = ensaio.publicar_simulado(aprovado)
    assert (r["modo"], r["contagens"]) == ("simulacao", {"simulado": 2})


@pytest.mark.parametrize("ficheiro, motivo", [("artifacts/03-publicacao.json", "alterado depois"), ("artifacts/ensaio-pasta-da-familia-2.jpg", "alterada depois da aprovação")])
def test_mudar_texto_ou_arte_depois_de_aprovar_bloqueia(aprovado, ficheiro, motivo):
    f = aprovado / ficheiro
    f.write_bytes(f.read_bytes() + b" ")
    with pytest.raises(PostizError, match=motivo):
        ensaio.publicar_simulado(aprovado)


class CanalFalso:
    """Faz de Postiz: guarda os pedidos. Nada sai do computador."""
    def __init__(self):
        self.imagens, self.posts = [], []

    def __call__(self, metodo, url, *, headers, json_body=None, file=None, timeout=30.0):
        if url.endswith("/integrations"):
            return 200, [{"id": r, "identifier": r, "disabled": False} for r in ("instagram", "facebook")]
        if url.endswith("/upload"):
            self.imagens.append(file[1])
            return 200, {"id": "x", "path": "https://canal.invalid/x"}
        self.posts.append(json_body)
        return 200, [{"postId": "falso"}]


def agendar_em_canal_falso(run, canal):
    return dispatch(run, send=True, schedule=True, client=Client("https://canal.invalid", "falsa", send=canal), now=ensaio.AGORA)


def test_canal_falso_recebe_exatamente_a_arte_aprovada(aprovado):
    arte = [f.read_bytes() for f in sorted(aprovado.glob("artifacts/*.jpg"))]
    canal = CanalFalso()
    assert agendar_em_canal_falso(aprovado, canal)["contagens"] == {"enviado": 2}
    assert canal.imagens == arte * 2 and [p["type"] for p in canal.posts] == ["schedule"] * 2


def test_arte_trocada_nao_chega_ao_canal_falso(aprovado):
    f = aprovado / "artifacts/ensaio-pasta-da-familia-2.jpg"
    f.write_bytes(f.read_bytes() + b" ")
    canal = CanalFalso()
    with pytest.raises(PostizError, match="alterada depois da aprovação"):
        agendar_em_canal_falso(aprovado, canal)
    assert canal.imagens == canal.posts == []


@pytest.mark.parametrize("onde", ["legenda", "cartao", "alt"])
def test_promessa_e_bloqueada_mesmo_com_aprovacao(tema, comecar, onde):
    frase = "Resultado garantido."
    if onde == "legenda":
        tema["legenda"] += frase
    elif onde == "cartao":
        tema["cartoes"][1]["itens"][0] = frase
    else:
        tema["alt"][0] = frase
    run = comecar(tema)
    ensaio.decidir(run, tema, "approve")
    ensaio.decidir(run, tema, "approve")
    with pytest.raises(PostizError, match="veredicto"):
        ensaio.publicar_simulado(run)


def test_medicao_separa_intencao_e_contacto_e_diz_a_cobertura():
    texto = medicao.relatorio(ensaio.ler("medicao-ficticia.json"))
    assert "NÚMEROS INVENTADOS" in texto and "| instagram | 80 | 40% | 9 | 2 | 3 | 6 | 2 | 1 |" in texto
    assert "| facebook | 30 | desconhecida |" in texto


@pytest.mark.parametrize("campo, valor", [("email", "x"), ("whatsapp_clique", -1), ("visitas_medidas", 999), ("processos_aceites", None)])
def test_medicao_recusa_campos_e_valores_errados(campo, valor):
    d = copy.deepcopy(ensaio.ler("medicao-ficticia.json"))
    d["canais"]["instagram"][campo] = valor
    with pytest.raises(ValueError):
        medicao.relatorio(d)
