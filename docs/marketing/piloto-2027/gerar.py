"""Gera os visuais do piloto (1080x1350). Uso: python3 gerar.py  (Playwright + fontes do next-app)."""
import base64, pathlib
from playwright.sync_api import sync_playwright
AQUI = pathlib.Path(__file__).parent; NEXT = AQUI.parents[2] / "next-app"
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
F = NEXT / "node_modules/@fontsource-variable"
FONTES = "".join(f"@font-face{{font-family:{n};src:url(data:font/woff2;base64,{b64(F/p)});font-weight:100 900}}" for n, p in [
    ("Titulo", "playfair-display/files/playfair-display-latin-wght-normal.woff2"), ("Texto", "inter/files/inter-latin-wght-normal.woff2")])
LOGO = "data:image/svg+xml;base64," + b64(NEXT / "public/kv-monogram-v2-inverse.svg"); LOGO2 = "data:image/svg+xml;base64," + b64(NEXT / "public/kv-monogram-v2.svg")
CSS = FONTES + """*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;font-family:Texto;color:#252b28;background:#faf8f4;padding:96px 88px;display:flex;flex-direction:column}
body.capa{background:#0f2d23;color:#f4efe5}h1{font:600 88px/1.1 Titulo}h2{font:600 68px/1.14 Titulo;color:#0f2d23}.capa h2{color:#f4efe5}
.sobre{font-size:30px;font-weight:600;color:#795e2d;margin-bottom:34px}.capa .sobre{color:#c3a46a}p{font-size:40px;line-height:1.45;margin-top:36px}
.meio{flex:1;display:flex;flex-direction:column;justify-content:center}.pe{display:flex;align-items:center;justify-content:space-between;font-size:26px;color:#4b564f}.capa .pe{color:#d9d3c4}.pe img{height:72px}
.linha{display:grid;grid-template-columns:330px 1fr;gap:36px;padding:38px 0;border-top:2px solid #ddd6c9;font-size:38px;line-height:1.4}.linha b{font:600 46px/1.2 Titulo;color:#1d493b}
.item{display:grid;grid-template-columns:64px 1fr;gap:26px;padding:24px 0;border-top:2px solid #ddd6c9;font-size:38px;line-height:1.35}.item i{font:600 44px/1 Titulo;color:#795e2d;font-style:normal}strong{color:#1d493b}"""
item = lambda xs: "<div style='margin-top:40px'>" + "".join(f"<div class=item><i>{n}</i><span>{t}</span></div>" for n, t in enumerate(xs, 1)) + "</div>"
linhas = lambda xs: "<div style='margin-top:44px'>" + "".join(f"<div class=linha><b>{a}</b><span>{b}</span></div>" for a, b in xs) + "</div>"
FONTES_LEGAIS = {"": "Fontes: Lei Orgânica n.º 1/2026 e DL n.º 234/2026", "p4-recusa-no-inicio": "Fonte: Decreto-Lei n.º 234/2026", "p3-quem-pode-pedir-online": "Fontes: Portal da Justiça e DL n.º 234/2026"}
PECAS = {
 "c1-duas-datas": ("Regras de transição", [
  ("capa", "<h1>Nacionalidade portuguesa em 2027</h1><p>Já fez o pedido? Veja qual data importa.</p>"),
  ("", "<h2>Dois irmãos. O mesmo avô português. Regras diferentes?</h2><p>Um já tinha feito o pedido quando a lei mudou. O outro só pediu depois. Os requisitos podem ser diferentes.</p>"),
  ("", "<h2>Duas datas, duas mudanças</h2>" + linhas([("19/05/2026", "A nova lei entrou em vigor."), ("01/01/2027", "Entraram em vigor as alterações ao Regulamento da Nacionalidade.")])),
  ("", "<h2>Fez o pedido antes de 19/05/2026?</h2><p>Se ele ainda aguardava decisão nessa data, em regra <strong>continua valendo o regulamento antigo</strong>. A data da decisão não muda isso.</p>"),
  ("", "<h2>Fez o pedido depois?</h2><p>Faltar regulamentação das provas não é, por si só, motivo para recusar o pedido logo no início. O processo aguarda. <strong>O requisito continua valendo.</strong></p>"),
  ("capa", "<h2>Antes de comparar com o pedido de um parente, confira:</h2><p>a data em que o seu pedido foi apresentado e a via de nacionalidade usada.</p><p>Há exceções previstas na lei.</p>")]),
 "c2-neto-em-2027": ("Netos de portugueses", [
  ("capa", "<h1>Neto de português: o&nbsp;que mudou</h1><p>O direito continua. A lei mudou em 19/05/2026 e o regulamento, em 01/01/2027.</p>"),
  ("", "<h2>O que continua igual</h2>" + item(["Não é preciso morar em Portugal", "Não é preciso comprovar renda", "As certidões que ligam as gerações continuam a ser a base do pedido"])),
  ("", "<h2>O que passou a ser pedido</h2>" + linhas([("Lei, desde 19/05/2026", "Para novos pedidos: conhecimentos de cultura, história e símbolos nacionais e de direitos, deveres e organização política, além de declaração solene."), ("Regulamento, desde 01/01/2027", "Trata das provas desses conhecimentos. A declaração é lida em voz alta e o pedido inclui a coleta de dados biométricos.")])),
  ("", "<h2>Brasileiro faz prova de português?</h2><p>Em regra, não. O conhecimento da língua é presumido. <strong>As outras duas provas não estão dispensadas.</strong></p>"),
  ("", "<h2>As provas já têm data?</h2><p>Ainda não. O formato e o valor dependem de portarias que ainda não estão disponíveis.</p><p>Desconfie de quem já anuncia preço, nota mínima ou número de perguntas.</p>"),
  ("capa", "<h2>O que dá para fazer agora</h2><p>Localizar o registro do avô ou da avó, reunir as certidões e conferir nomes e datas em todas elas.</p>")]),
 "p3-quem-pode-pedir-online": ("Pedido online", [
  ("", "<h2>Posso fazer o pedido pela internet?</h2>" + linhas([("Com advogado", "O pedido é feito online, no serviço usado por advogados e solicitadores inscritos em Portugal."), ("Sem advogado", "Entrega presencial, na conservatória ou no consulado. O regulamento prevê casos online, a definir por portaria.")]) + "<p style='font-size:32px'>A regra do correio mudou em 01/01/2027. Confirme com o IRN antes de enviar um pedido novo ou documentos de um processo já aberto.</p>")]),
 "p4-recusa-no-inicio": ("Antes de entregar", [
  ("", "<h2>O que pode travar o pedido logo no início</h2>" + item(["Formulário incompleto ou sem assinatura", "Documento de identificação vencido ou em falta", "Certidão em falta ou sem valor de prova", "Falta da prova de poderes de quem representa"]) + "<p style='font-size:32px'>Quem recebe a notificação tem 20 dias para responder.</p>")]),
}
def gerar(pecas, destino, rodapes, aviso="Informação geral. Não substitui consulta."):
    """Desenha as peças em `destino`. `rodapes` diz a fonte de cada peça (a chave "" serve as restantes)."""
    feitos = []
    with sync_playwright() as p:
        g = p.chromium.launch().new_page(viewport={"width": 1080, "height": 1350})
        for nome, (tema, cartoes) in pecas.items():
            for i, (classe, html) in enumerate(cartoes, 1):
                n = f"{i} / {len(cartoes)}" if len(cartoes) > 1 else "viannalegal.com.br"
                g.set_content(f"<style>{CSS}</style><body class='{classe}'><div class=sobre>{tema}</div><div class=meio>{html}</div><div class=pe><span>{rodapes.get(nome, rodapes[''])}<br>{aviso}</span><span>{n}</span><img src='{LOGO if classe else LOGO2}'></div></body>")
                g.evaluate("document.fonts.ready"); assert g.evaluate("document.body.scrollHeight<=1350 && document.body.scrollWidth<=1080"), (nome, i)
                feitos.append(pathlib.Path(destino) / f"{nome}-{i}.jpg"); g.screenshot(path=str(feitos[-1]), type="jpeg", quality=88)
    return feitos


if __name__ == "__main__":
    gerar(PECAS, AQUI / "visuais", FONTES_LEGAIS)
