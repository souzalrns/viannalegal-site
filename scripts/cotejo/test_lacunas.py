"""Regressões da porta de aprovação editorial."""

import csv
import json
import subprocess
import sys
import tempfile
import unittest
from copy import deepcopy
from pathlib import Path


SCRIPT = Path(__file__).with_name("lacunas.py").resolve()
URL = "https://www.cidadaniaevisto.com.br/blog/exemplo"
FONTE = "https://diariodarepublica.pt/dr/legislacao-consolidada/exemplo"


def escrever_csv(caminho, colunas, linhas):
    with caminho.open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(colunas)
        writer.writerows(linhas)


class PortaEditorial(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.raiz = Path(tmp.name)
        self.html = self.raiz / "html"
        self.html.mkdir()
        self.artigo = self.criar_pagina("primeiro", "<h2>Perguntas frequentes</h2>"
            "<p><strong>Pergunta de decisão?</strong> Um parágrafo sem resposta.</p>"
            "<h2>Onde encontrar</h2><p><a href='/segundo'>Leia o destino.</a></p>")
        self.destino = self.criar_pagina("segundo", "<h2>Resposta da página</h2>"
            "<p>Use a certidão do requerente.</p><p>Se nasceu no estrangeiro, confirme o registo.</p>"
            f"<p>Localize o número do assento. <a href='{FONTE}'>Artigo 10.º</a></p>")
        self.escrever_estrutura()
        self.ponto = {
            "id": "certidao-para-o-pedido", "pergunta": "Qual certidão preciso?",
            "origem": "csv", "secao_concorrente": "Documentos", "comparacao": "Enumera certidões.",
            "estado": "validado", "tipo": "via_link", "destino": "/segundo", "secao": "Resposta da página",
            "secao_origem": "Onde encontrar", "resposta": "Use a certidão do requerente",
            "condicao": "Se nasceu no estrangeiro", "passo": "Localize o número do assento",
            "fonte": {"url": FONTE, "referencia": "Artigo 10.º"},
            "resultado": "supera", "ganho": "Explica o que procurar no registo.",
            "diferencial": "Localize o número do assento",
        }
        ponto_corpo = {**self.ponto, "id": "identificar-linha", "origem": "corpo",
                       "pergunta": "Qual registo preciso identificar?"}
        self.registo = [{"artigo": self.artigo, "url": URL, "leitura": {
            "data": "2026-01-01", "secao": "Documentos"}, "pontos": [self.ponto, ponto_corpo],
            "decisao_final": {
                "melhor_entre_consultados": True, "recomendaria": True,
                "consulta": "documentos e número do assento", "url_alternativa": "https://justica.gov.pt/assentos",
                "comparacao_final": "A outra página enumera os documentos. A nossa explica como identificar o registo.",
                "ganhos": ["certidao-para-o-pedido"],
            }}]

    def criar_pagina(self, slug, corpo):
        mdx = f"{slug}.mdx"
        (self.raiz / mdx).write_text(f'---\nroute_path: "/{slug}"\n---\n# Teste\n', encoding="utf-8")
        (self.html / f"{slug}.html").write_text(
            f'<link rel="canonical" href="https://viannalegal.com.br/{slug}">'
            '<script type="application/ld+json">{"@type":"FAQPage","mainEntity":[{"name":"Pergunta de decisão?"}]}</script>'
            f'<main>{corpo}</main>' if slug == "primeiro" else
            f'<link rel="canonical" href="https://viannalegal.com.br/{slug}"><main>{corpo}</main>', encoding="utf-8")
        return mdx

    def escrever_estrutura(self, url=URL):
        escrever_csv(self.raiz / "estrutura.csv", ["url", "estado", "perguntas"], [[url, "ok", "Qual certidão preciso?"]])

    def correr(self, *argumentos, usar_registo=True):
        (self.raiz / "registo.json").write_text(json.dumps(self.registo), encoding="utf-8")
        opcoes = ["--revisao", "registo.json", "--html-dir", "html"] if usar_registo else []
        return subprocess.run([sys.executable, str(SCRIPT), "--csv", "estrutura.csv", "--maximo", "0",
                               *opcoes, *argumentos], cwd=self.raiz, capture_output=True, text=True)

    def test_pilar_e_artigo_resolvem_ligacoes_considerando_a_mesma_raiz(self):
        from lacunas import higiene

        next_app = self.raiz / "next-app"
        blog = next_app / "content" / "blog"
        blog.mkdir(parents=True)
        (blog / "destino.mdx").touch()
        (next_app / "app" / "prazos").mkdir(parents=True)
        texto = "[Destino](/blog/destino) · [Prazos](/prazos) · [Ausente](/blog/ausente)"

        for pagina in (blog / "origem.mdx", next_app / "content" / "custos.mdx"):
            with self.subTest(pagina=pagina):
                relatorio, falhas = higiene(pagina, "", texto)
                self.assertEqual(falhas, 1)
                self.assertIn("links internos sem destino: 1 (/blog/ausente)", "\n".join(relatorio))

    def test_passagem_com_html_e_destino(self):
        r = self.correr("--artigo", self.artigo, "--url", URL)
        self.assertEqual(r.returncode, 0, r.stderr + r.stdout)
        self.assertIn("VALIDADA [supera]", r.stdout)
        self.assertIn("FINALIZADO", r.stdout)

    def test_portal_da_uniao_europeia_e_fonte_oficial(self):
        from evidencias import fonte_primaria

        self.assertTrue(fonte_primaria({
            "url": "https://europa.eu/youreurope/citizens/residence/residence-rights/index_pt.htm",
            "referencia": "Your Europe — direito de residência",
        }))
        self.assertFalse(fonte_primaria({
            "url": "https://europa.eu.exemplo.com/youreurope",
            "referencia": "Your Europe",
        }))

    def test_decisao_negativa_bloqueia_com_melhoria(self):
        decisao = self.registo[0]["decisao_final"]
        decisao.update(recomendaria=False, melhorias=["Incluir um exemplo de assento incompleto."])
        r = self.correr("--artigo", self.artigo, "--url", URL)
        self.assertEqual(r.returncode, 1)
        self.assertIn("A corrigir · Incluir um exemplo de assento incompleto.", r.stdout)
        self.assertNotIn("FINALIZADO", r.stdout)

    def test_decisao_ausente_ou_sem_ganho_validado(self):
        self.registo[0]["decisao_final"]["ganhos"] = ["intencao-nao-validada"]
        r = self.correr("--artigo", self.artigo, "--url", URL)
        self.assertEqual(r.returncode, 1)
        self.assertIn("ganho validado no HTML neste artigo", r.stdout)
        del self.registo[0]["decisao_final"]
        r = self.correr("--artigo", self.artigo, "--url", URL)
        self.assertEqual(r.returncode, 1)
        self.assertIn("Registar uma única decisão final por artigo", r.stdout)

    def test_so_o_concorrente_principal_nao_aprova_a_decisao_final(self):
        self.registo[0]["decisao_final"]["url_alternativa"] = URL
        r = self.correr("--artigo", self.artigo, "--url", URL)
        self.assertEqual(r.returncode, 1)
        self.assertIn("referência complementar deve vir de outro site", r.stdout)

    def test_trecho_forjado_ou_fora_da_secao(self):
        for trecho in ("Um parágrafo sem resposta", "Texto que nunca foi publicado"):
            with self.subTest(trecho=trecho):
                self.ponto["resposta"] = trecho
                r = self.correr("--artigo", self.artigo, "--url", URL)
                self.assertEqual(r.returncode, 1)
                self.assertIn("resposta sem trecho literal", r.stdout)

    def test_faq_errada_com_a_mesma_contagem(self):
        caminho = self.html / "primeiro.html"
        html = caminho.read_text(encoding="utf-8").replace('{"name":"Pergunta de decisão?"}', '{"name":"Outra pergunta?"}')
        caminho.write_text(html, encoding="utf-8")
        r = self.correr("--artigo", self.artigo, "--url", URL)
        self.assertEqual(r.returncode, 1)
        self.assertIn("FALHA FAQ visível: 1 perguntas; FAQPage no JSON-LD: 1", r.stdout)
        self.assertNotIn("FINALIZADO", r.stdout)

    def test_sem_registo_ou_sem_extracao(self):
        r = self.correr("--artigo", self.artigo, "--url", URL, usar_registo=False)
        self.assertEqual(r.returncode, 2)
        self.escrever_estrutura(url=URL + "-outro")
        r = self.correr("--artigo", self.artigo, "--url", URL)
        self.assertEqual(r.returncode, 2)

    def test_lote_usa_html_proprio_e_um_destino_por_intencao(self):
        escrever_csv(self.raiz / "mapa.csv", ["artigo", "url_concorrente"],
                     [[self.artigo, URL], [self.destino, URL]])
        outra = deepcopy(self.registo[0])
        outra["artigo"] = self.destino
        for ponto in outra["pontos"]:
            ponto["tipo"] = "direta"
        self.registo.append(outra)
        r = self.correr("--mapa", "mapa.csv")
        self.assertEqual(r.returncode, 0, r.stderr + r.stdout)
        outra["pontos"][0]["destino"] = "/primeiro"
        r = self.correr("--mapa", "mapa.csv")
        self.assertEqual(r.returncode, 2)
        self.assertIn("possível canibalização", r.stderr)


if __name__ == "__main__":
    unittest.main()
