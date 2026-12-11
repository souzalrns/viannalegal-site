"""Verifica a documentação editorial e a sua correspondência com o HTML do build."""

import json
import re
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

from bs4 import BeautifulSoup


CONCORRENTE = "cidadaniaevisto.com.br"
FONTE_OFICIAL = ("diariodarepublica.pt", "dre.pt", "gov.pt", "gov.br", "europa.eu", "parlamento.pt", "tribunalconstitucional.pt", "portal.oa.pt")
SUFIXOS_OFICIAIS = (".gov.pt", ".gov.br", ".jus.br", ".europa.eu")
ROTA = re.compile(r"/(?:[a-z0-9-]+/)*[a-z0-9-]+")
TITULOS = {"h1", "h2", "h3", "h4", "h5", "h6"}
BLOCOS = {"p", "li", "td", "th", "dd"}
FORA_DO_CONTEUDO = "nav, aside, footer, script, style, template, [hidden], [aria-hidden=true]"


def campo(registo, nome):
    valor = registo.get(nome)
    return valor.strip() if isinstance(valor, str) else ""


def texto_normalizado(texto):
    return " ".join(texto.split()).casefold()


def url_concorrente(url):
    p = urlparse(url)
    return (p.scheme == "https" and p.netloc in {CONCORRENTE, f"www.{CONCORRENTE}"}
            and bool(re.fullmatch(r"/blog/[^/]+/?", p.path)) and not p.query and not p.fragment)


def ler_revisoes(caminho):
    dados = json.loads(Path(caminho).read_text(encoding="utf-8"))
    if not isinstance(dados, list):
        raise ValueError("o ficheiro de revisão deve conter uma lista de pares artigo/concorrente")
    revisoes, destinos, perguntas = {}, {}, {}
    for revisao in dados:
        if not isinstance(revisao, dict):
            raise ValueError("cada revisão deve ser um objeto")
        artigo, url = campo(revisao, "artigo"), campo(revisao, "url").rstrip("/")
        chave = (artigo, url)
        pontos = revisao.get("pontos")
        if not artigo or not url_concorrente(url) or chave in revisoes or not isinstance(pontos, list):
            raise ValueError(f"revisão inválida ou repetida: {chave}")
        revisoes[chave] = revisao
        ids = set()
        for ponto in pontos:
            if not isinstance(ponto, dict):
                raise ValueError(f"cada ponto deve ser um objeto: {chave}")
            ident = campo(ponto, "id")
            pergunta = texto_normalizado(campo(ponto, "pergunta"))
            if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", ident) or ident in ids or not pergunta:
                raise ValueError(f"identificador de intenção inválido ou repetido: {chave}, {ident!r}")
            ids.add(ident)
            destino = campo(ponto, "destino")
            if destino:
                if destinos.setdefault(ident, destino) != destino:
                    raise ValueError(f"possível canibalização: {ident} tem mais de um destino principal")
                if perguntas.setdefault(pergunta, destino) != destino:
                    raise ValueError(f"possível canibalização: «{pergunta}» tem mais de um destino principal")
    return revisoes


def rota_mdx(artigo):
    frontmatter = artigo.read_text(encoding="utf-8").split("---", 2)
    if len(frontmatter) != 3 or frontmatter[0].strip():
        raise ValueError(f"frontmatter ausente: {artigo}")
    match = re.search(r"""^route_path:\s*["']?(/[^"'\s]+)["']?\s*$""", frontmatter[1], re.M)
    if not match or not ROTA.fullmatch(match[1]):
        raise ValueError(f"route_path inválido: {artigo}")
    return match[1]


def caminho_html(raiz, rota):
    if not ROTA.fullmatch(rota):
        raise ValueError(f"destino inválido: {rota}")
    caminho = Path(raiz) / rota.lstrip("/")
    for candidato in (caminho.with_suffix(".html"), caminho / "index.html"):
        if candidato.is_file():
            return candidato
    raise FileNotFoundError(f"HTML do build ausente para {rota} em {raiz}")


class Pagina:
    def __init__(self, caminho, rota):
        self.html = Path(caminho).read_text(encoding="utf-8")
        soup = BeautifulSoup(self.html, "html.parser")
        canonical = soup.find("link", rel="canonical")
        main = soup.find("main")
        if not canonical or urlparse(canonical.get("href", "")).path.rstrip("/") != rota or not main:
            raise ValueError(f"HTML não corresponde à rota {rota}: {caminho}")
        for elemento in reversed(main.select(FORA_DO_CONTEUDO)):
            elemento.decompose()
        self.main = main
        self.texto = main.get_text(" ", strip=True)

    def secao(self, titulo):
        """Uma secção começa num cabeçalho ou numa pergunta em negrito num parágrafo próprio."""
        candidatos = self.main.find_all(lambda t: t.name in TITULOS or self._pergunta_faq(t))
        for inicio in candidatos:
            titulo_visivel = inicio.get_text(" ", strip=True)
            blocos, links = [], []
            if inicio.name == "strong":
                paragrafo = inicio.parent
                resto = paragrafo.get_text(" ", strip=True).removeprefix(titulo_visivel)
                blocos.append(texto_normalizado(resto))
            if texto_normalizado(titulo_visivel) != texto_normalizado(titulo):
                continue
            for item in inicio.next_elements:
                if getattr(item, "name", None) in TITULOS or self._pergunta_faq(item):
                    break
                if getattr(item, "name", None) in BLOCOS:
                    blocos.append(texto_normalizado(item.get_text(" ", strip=True)))
                if getattr(item, "name", None) == "a":
                    links.append(item.get("href", ""))
            return blocos, links
        return [], []

    @staticmethod
    def _pergunta_faq(tag):
        if getattr(tag, "name", None) != "strong" or tag.parent.name != "p":
            return False
        return tag.parent.find("strong", recursive=False) is tag and tag.get_text(" ", strip=True).endswith("?")


def fonte_primaria(fonte):
    if not isinstance(fonte, dict) or not campo(fonte, "referencia"):
        return False
    url = campo(fonte, "url")
    arquivo = campo(fonte, "arquivo")
    if arquivo:
        caminho = Path(arquivo).resolve()
        return caminho.is_relative_to(Path("docs/fontes").resolve()) and caminho.is_file()
    p = urlparse(url)
    host = p.hostname or ""
    return bool(p.scheme == "https" and p.path.strip("/") and not p.username
                and (host in FONTE_OFICIAL or host.endswith(SUFIXOS_OFICIAIS)))


def contem_trecho(blocos, trecho):
    # Um título, um termo inventariado ou uma palavra isolada não prova a resposta.
    literal = texto_normalizado(trecho)
    return len(literal.split()) >= 3 and any(literal in bloco for bloco in blocos)


def verificar_ponto(ponto, rota, carregar):
    estado = campo(ponto, "estado")
    if not campo(ponto, "secao_concorrente") or not campo(ponto, "comparacao"):
        return ["falta localizar e avaliar a cobertura no concorrente"]
    if estado == "excluido":
        return [] if campo(ponto, "motivo") else ["exclusão sem justificação"]
    if estado != "validado":
        return [campo(ponto, "motivo") or "resposta por validar"]
    falhas = []
    destino = campo(ponto, "destino")
    tipo = campo(ponto, "tipo")
    if tipo not in {"direta", "via_link"} or not ROTA.fullmatch(destino) or (destino == rota) != (tipo == "direta"):
        return ["tipo de resposta e destino principal incoerentes"]
    try:
        pagina = carregar(destino)
    except (OSError, ValueError) as exc:
        return [str(exc)]
    blocos, links = pagina.secao(campo(ponto, "secao"))
    if not blocos:
        return ["secção da resposta não encontrada no conteúdo renderizado"]
    for nome in ("resposta", "passo"):
        if not contem_trecho(blocos, campo(ponto, nome)):
            falhas.append(f"{nome} sem trecho literal na secção indicada")
    condicao = campo(ponto, "condicao")
    if condicao and campo(ponto, "sem_condicao"):
        falhas.append("registar condição ou justificar a sua ausência, não ambos")
    elif not (contem_trecho(blocos, condicao) if condicao else campo(ponto, "sem_condicao")):
        falhas.append("condição relevante sem trecho ou sem justificação")
    fonte = ponto.get("fonte")
    if not fonte_primaria(fonte):
        falhas.append("fonte primária sem endereço oficial ou documento local e referência precisa")
    elif (not campo(fonte, "url") or campo(fonte, "url") not in links) and not any(
        texto_normalizado(campo(fonte, "referencia")) in bloco for bloco in blocos
    ):
        falhas.append("fonte sem citação nem link na secção da resposta")
    resultado = campo(ponto, "resultado")
    if resultado == "supera":
        if not campo(ponto, "ganho") or not contem_trecho(blocos, campo(ponto, "diferencial")):
            falhas.append("ganho editorial sem explicação ou sem trecho que o prove")
    elif resultado != "equivale":
        falhas.append("avaliação comparativa ainda não concluída")
    if tipo == "via_link":
        _, links_origem = carregar(rota).secao(campo(ponto, "secao_origem"))
        if not any(urlparse(link).path.rstrip("/") == destino for link in links_origem if link.startswith("/") and not link.startswith("//")):
            falhas.append("a secção de origem não liga ao destino principal")
    return falhas


def avaliar(revisao, perguntas_csv, rota, carregar):
    pagina = revisao["url"]
    md = [f"### Cobertura verificada contra {pagina}", ""]
    falhas = 0

    def apontar(mensagem):
        nonlocal falhas
        md.append(f"- ABERTA · {mensagem}")
        falhas += 1

    leitura = revisao.get("leitura")
    try:
        data = date.fromisoformat(campo(leitura, "data")) if isinstance(leitura, dict) else None
    except ValueError:
        data = None
    if not data or data > date.today() or not campo(leitura, "secao"):
        apontar("registar data e secção lida no corpo do concorrente")
    pontos = revisao["pontos"]
    origens = {"csv", "corpo", "oportunidade"}
    if not any(campo(p, "origem") in {"corpo", "oportunidade"} for p in pontos):
        apontar("registar pelo menos um ponto encontrado no corpo ou uma oportunidade adicional")
    qs_csv = {texto_normalizado(q): q for q in perguntas_csv}
    qs_reg = set()
    ganhos = set()
    for ponto in pontos:
        pergunta = campo(ponto, "pergunta")
        origem = campo(ponto, "origem")
        if origem not in origens:
            apontar(f"{pergunta} · origem inválida")
            continue
        if origem == "csv":
            chave = texto_normalizado(pergunta)
            if chave not in qs_csv or chave in qs_reg:
                apontar(f"{pergunta} · pergunta do CSV ausente ou repetida no registo exato")
                continue
            qs_reg.add(chave)
        erros = verificar_ponto(ponto, rota, carregar)
        if erros:
            apontar(f"{pergunta} · " + " | ".join(erros))
            continue
        if campo(ponto, "estado") == "excluido":
            md.append(f"- EXCLUÍDA · {pergunta} · {campo(ponto, 'motivo')}")
            continue
        resultado = campo(ponto, "resultado")
        if resultado == "supera":
            ganhos.add(ponto["id"])
        md.append(f"- VALIDADA [{resultado}] · {pergunta} → {ponto['destino']} · {ponto['secao']}")
        fonte = ponto["fonte"]
        md.extend([
            f"  - Resposta «{ponto['resposta']}»",
            f"  - Condição «{campo(ponto, 'condicao') or campo(ponto, 'sem_condicao')}»",
            f"  - Próximo passo «{ponto['passo']}»",
            f"  - Fonte {fonte['referencia']} · {campo(fonte, 'url') or campo(fonte, 'arquivo')}",
            f"  - Cotejo em «{ponto['secao_concorrente']}» · {ponto['comparacao']}",
        ])
        if resultado == "supera":
            md.append(f"  - Ganho · {ponto['ganho']} · «{ponto['diferencial']}»")
    for chave, pergunta in qs_csv.items():
        if chave not in qs_reg:
            apontar(f"{pergunta} · sem registo exato")
    if not ganhos:
        apontar("nenhum ganho concreto comprovado em relação a esta página do concorrente")
    md.append("")
    return md, falhas, ganhos


def decisao_final(registos, ganhos, falhas_anteriores):
    """Fecha o artigo inteiro depois de todas as comparações."""
    md = [
        "### Decisão final do artigo",
        "",
        "**Entre os melhores artigos encontrados na internet para esta pergunta, este é o melhor?**",
        "",
        "**É o artigo que eu escolheria recomendar ao leitor e citar como referência?**",
        "",
    ]
    if len(registos) != 1 or not isinstance(registos[0], dict):
        md += ["**CORRIGIR E REAVALIAR.** Registar uma única decisão final por artigo.", ""]
        return md, 1

    registo = registos[0]
    erros = []
    melhor = registo.get("melhor_entre_consultados")
    recomenda = registo.get("recomendaria")
    for rotulo, resposta in (("Melhor entre os consultados", melhor), ("Recomendaria e citaria", recomenda)):
        estado = "Sim" if resposta is True else "Não" if resposta is False else "Por responder"
        md.append(f"- {rotulo} · {estado}")
        if type(resposta) is not bool:
            erros.append(f"responder sim ou não a «{rotulo}»")
    consulta = campo(registo, "consulta")
    alternativa = campo(registo, "url_alternativa")
    comparacao = campo(registo, "comparacao_final")
    p = urlparse(alternativa)
    if not consulta or p.scheme != "https" or not p.hostname or p.username or not p.path.strip("/") or not comparacao:
        erros.append("registar a pesquisa, um artigo alternativo relevante e a diferença que decide a escolha")
    elif p.hostname.removeprefix("www.") in {CONCORRENTE, "viannalegal.com.br"}:
        erros.append("a referência complementar deve vir de outro site")
    else:
        md.extend([f"- Pesquisa · {consulta}", f"- Alternativa · {alternativa}", f"- Comparação final · {comparacao}"])

    if melhor is True and recomenda is True:
        ids = registo.get("ganhos")
        if not isinstance(ids, list) or not ids or any(not isinstance(i, str) or i not in ganhos for i in ids):
            erros.append("ligar a decisão a pelo menos um ganho validado no HTML neste artigo")
        else:
            md.append(f"- Ganhos verificados · {', '.join(ids)}")
    elif melhor is False or recomenda is False:
        melhorias = registo.get("melhorias")
        if not isinstance(melhorias, list) or not melhorias or any(not isinstance(m, str) or not m.strip() for m in melhorias):
            erros.append("indicar as correções concretas a fazer antes de voltar a avaliar")
        else:
            md.extend(f"- A corrigir · {m.strip()}" for m in melhorias)
    md.extend(f"- ABERTA · {erro}" for erro in erros)
    passou = melhor is True and recomenda is True and not erros
    md += ["", "**FINALIZADO.**" if passou and not falhas_anteriores else "**CORRIGIR E REAVALIAR.**", ""]
    return md, int(not passou)
