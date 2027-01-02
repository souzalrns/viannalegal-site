"""O site só mede com consentimento em vigor. Corre no browser, com o site compilado e sem rede real:

    cd next-app && npm run build && npx next start -p 3100
    SITE=http://localhost:3100 python3 -m pytest test_consentimento.py

Envios, WhatsApp e Google Analytics são simulados. Os dados escritos nos formulários são inventados.
"""
import json, os

import pytest
from playwright.sync_api import sync_playwright

SITE = os.environ.get("SITE")
pytestmark = pytest.mark.skipif(not SITE, reason="falta SITE=http://localhost:<porta> com o site compilado")
SINAIS = ("whatsapp_clique", "formulario_enviado", "quiz_enviado")
PESSOA = {"nome": "Pessoa Inventada", "email": "inventada@example.com", "telefone": "000000000", "mensagem": "Mensagem inventada do ensaio."}
# Faz de Google Analytics: guarda entre páginas o que teria saído, e respeita o interruptor oficial.
GA_FALSO = """(() => { const dl = window.dataLayer, sair = a => { if (a[0] === 'event' && !window['ga-disable-G-HLQ0ZPK4BP']) window.saiu(JSON.stringify([...a])) };
  [...dl].forEach(sair); const p = dl.push.bind(dl); dl.push = a => { p(a); sair(a) } })()"""


@pytest.fixture(scope="module")
def navegador():
    with sync_playwright() as p:
        b = p.chromium.launch()
        yield b
        b.close()


@pytest.fixture
def ctx(navegador):
    c = navegador.new_context()
    c.saiu, c.envios, c.antes_de_responder, c.aceite = [], [], None, True

    def rota(r):
        url = r.request.url
        if url.startswith(SITE):
            return r.continue_()
        if "googletagmanager.com" in url:
            return r.fulfill(content_type="text/javascript", body=GA_FALSO)
        if "api.web3forms.com" in url:
            c.envios.append(r.request.post_data_json)
            if c.antes_de_responder:
                c.antes_de_responder()
            return r.fulfill(json={"success": c.aceite})
        return r.abort()

    c.route("**/*", rota)
    c.expose_function("saiu", lambda t: c.saiu.append(json.loads(t)))
    yield c
    c.close()


def abrir(ctx, caminho="/contato", escolha=None):
    p = ctx.new_page()
    p.goto(SITE + caminho, wait_until="networkidle")
    if escolha:
        p.get_by_role("button", name=escolha, exact=True).click()
        if escolha == "Aceitar":
            p.wait_for_function("!!document.getElementById('ga4-loader')")
            p.wait_for_load_state("networkidle")
    return p


def retirar(p):
    p.get_by_role("button", name="Preferências de cookies").click()
    p.get_by_role("button", name="Recusar", exact=True).click()
    p.wait_for_timeout(300)
    p.wait_for_load_state("networkidle")


def whatsapp(p):
    # O clique é real para o site; só a saída da página é travada, para o teste continuar.
    p.evaluate("""() => { document.addEventListener('click', e => e.preventDefault(), { once: true });
        document.querySelector('a[href*="wa.me/"]').click() }""")
    p.wait_for_timeout(200)


def formulario(p):
    p.fill("#contact-name", PESSOA["nome"]); p.fill("#contact-email", PESSOA["email"])
    p.fill("#contact-phone", PESSOA["telefone"]); p.fill("#contact-message", PESSOA["mensagem"])
    p.get_by_role("button", name="Enviar mensagem").click()
    p.wait_for_timeout(500)


def quiz(p):
    for _ in range(12):
        if p.get_by_role("button", name="Quero avaliação por e-mail").count():
            break
        p.locator(".quiz-option-button, .quiz-comparison-button").first.click()
        p.wait_for_timeout(100)
    p.get_by_role("button", name="Quero avaliação por e-mail").click()
    p.get_by_label("Seu nome").fill(PESSOA["nome"]); p.get_by_label("Seu e-mail").fill(PESSOA["email"])
    p.get_by_label("WhatsApp (opcional)").fill(PESSOA["telefone"])
    p.get_by_role("button", name="Enviar e receber análise").click()
    p.wait_for_timeout(500)


ACOES = {"whatsapp_clique": ("/contato", whatsapp), "formulario_enviado": ("/contato", formulario), "quiz_enviado": ("/quiz-elegibilidade", quiz)}


@pytest.mark.parametrize("sinal", SINAIS)
def test_aceite_mede_so_o_sinal_e_sem_dados_pessoais(ctx, sinal):
    caminho, agir = ACOES[sinal]
    agir(abrir(ctx, caminho, "Aceitar"))
    assert ctx.saiu == [["event", sinal, {"pagina": caminho}]]
    assert len(ctx.envios) == (sinal != "whatsapp_clique")
    assert not any(v in json.dumps(ctx.saiu, ensure_ascii=False) for v in PESSOA.values())


@pytest.mark.parametrize("escolha", [None, "Recusar"])
@pytest.mark.parametrize("sinal", SINAIS)
def test_sem_escolha_ou_recusado_nao_mede_mas_o_envio_funciona(ctx, sinal, escolha):
    caminho, agir = ACOES[sinal]
    p = abrir(ctx, caminho, escolha)
    agir(p)
    assert ctx.saiu == [] and not p.evaluate("!!document.getElementById('ga4-loader')")
    assert len(ctx.envios) == (sinal != "whatsapp_clique")


@pytest.mark.parametrize("sinal", SINAIS)
def test_retirado_depois_de_aceitar_nao_mede(ctx, sinal):
    caminho, agir = ACOES[sinal]
    p = abrir(ctx, caminho, "Aceitar")
    retirar(p)
    agir(p)
    assert ctx.saiu == [] and len(ctx.envios) == (sinal != "whatsapp_clique")
    assert not p.evaluate("!!document.getElementById('ga4-loader')")


@pytest.mark.parametrize("sinal", SINAIS)
def test_retirado_noutro_separador_vale_logo_neste(ctx, sinal):
    caminho, agir = ACOES[sinal]
    p = abrir(ctx, caminho, "Aceitar")
    retirar(abrir(ctx))
    assert p.evaluate("window['ga-disable-G-HLQ0ZPK4BP']") is True  # também para os sinais automáticos do Google
    agir(p)
    assert ctx.saiu == []


def test_retirado_enquanto_o_formulario_segue_nao_mede(ctx):
    p = abrir(ctx, escolha="Aceitar")
    outro = abrir(ctx)
    ctx.antes_de_responder = lambda: outro.evaluate("localStorage.setItem('vl-cookie-consent', 'denied')")
    formulario(p)
    assert len(ctx.envios) == 1 and ctx.saiu == []


@pytest.mark.parametrize("falha", ["setItem", "setItem,getItem,removeItem"])
def test_armazenamento_com_falha_respeita_a_ultima_escolha(ctx, falha):
    p = abrir(ctx, escolha="Aceitar")
    p.evaluate("ms => ms.split(',').forEach(m => { Storage.prototype[m] = () => { throw new Error('sem armazenamento') } })", falha)
    retirar(p)
    whatsapp(p)
    assert ctx.saiu == []
    p.get_by_role("button", name="Preferências de cookies").click()
    p.get_by_role("button", name="Aceitar", exact=True).click()
    whatsapp(p)
    assert [e[1] for e in ctx.saiu] == ["whatsapp_clique"]


def test_voltar_a_aceitar_volta_a_medir(ctx):
    p = abrir(ctx, escolha="Aceitar")
    retirar(p)
    p.get_by_role("button", name="Preferências de cookies").click()
    p.get_by_role("button", name="Aceitar", exact=True).click()
    p.wait_for_load_state("networkidle")
    whatsapp(p)
    assert [e[1] for e in ctx.saiu] == ["whatsapp_clique"]


def test_envio_que_falha_nao_conta(ctx):
    ctx.aceite = False
    formulario(abrir(ctx, escolha="Aceitar"))
    assert len(ctx.envios) == 1 and ctx.saiu == []
