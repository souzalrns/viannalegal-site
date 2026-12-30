"""python3 -m pytest test_ensaio.py: prova os bloqueios do ensaio. Sem rede, sem IA, sem dados reais."""
import copy, shutil

import pytest

import ensaio
import medicao
from plan_runner.graph import PlanError
from plan_runner.postiz import PostizError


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


@pytest.mark.parametrize("ficheiro, motivo", [("artifacts/03-publicacao.json", "alterado depois"), ("artifacts/ensaio-pasta-da-familia-2.jpg", "arte mudou")])
def test_mudar_texto_ou_arte_depois_de_aprovar_bloqueia(aprovado, ficheiro, motivo):
    f = aprovado / ficheiro
    f.write_bytes(f.read_bytes() + b" ")
    with pytest.raises(PostizError, match=motivo):
        ensaio.publicar_simulado(aprovado)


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
