"""Relatório de medição: separa intenção, envio, contacto recebido, consulta e processo.

Recebe só totais por canal. Recusa campos que não conhece, para nunca entrarem dados pessoais.
"""
SITE = ("visitas_medidas", "whatsapp_clique", "formulario_enviado", "quiz_enviado")  # só quem aceitou os cookies
ESCRITORIO = ("contactos_recebidos", "consultas_marcadas", "processos_aceites")  # totais dados pela Kathia
CAMPOS = ("visitas_totais", *SITE, *ESCRITORIO)


def cobertura(c):
    """Parte das visitas que aceitou ser medida. Sem o total, não se sabe, e diz-se isso."""
    return f"{c['visitas_medidas'] / c['visitas_totais']:.0%}" if c["visitas_totais"] else "desconhecida"


def relatorio(dados):
    for canal, c in dados["canais"].items():
        if set(c) != set(CAMPOS):
            raise ValueError(f"{canal}: campos em falta ou não previstos: {sorted(set(c) ^ set(CAMPOS))}")
        for campo, v in c.items():
            if v is None and campo == "visitas_totais":
                continue
            if type(v) is not int or v < 0:
                raise ValueError(f"{canal}.{campo}: tem de ser um número inteiro, sem negativos")
        if c["visitas_totais"] is not None and c["visitas_medidas"] > c["visitas_totais"]:
            raise ValueError(f"{canal}: há mais visitas medidas do que visitas totais")
    aviso = "**NÚMEROS INVENTADOS para o ensaio. Não são resultados da ViannaLegal.**\n\n" if dados["ficticio"] else ""
    linhas = [f"| {n} | {c['visitas_medidas']} | {cobertura(c)} | {c['whatsapp_clique']} | {c['formulario_enviado']} | {c['quiz_enviado']} | "
              f"{c['contactos_recebidos']} | {c['consultas_marcadas']} | {c['processos_aceites']} |" for n, c in dados["canais"].items()]
    return (f"# Medição · {dados['periodo']}\n\n{aviso}"
            "| Canal | Visitas medidas | Cobertura | Cliques no WhatsApp (intenção) | Formulários enviados | Testes enviados | Contactos recebidos | Consultas marcadas | Processos aceites |\n"
            "|---|---|---|---|---|---|---|---|---|\n" + "\n".join(linhas) + "\n\n"
            "- **Clique no WhatsApp não é contacto.** A pessoa pode abrir a conversa e não escrever.\n"
            "- Visitas, cliques e envios só contam quem aceitou os cookies. A cobertura diz que parte das visitas foi medida.\n"
            "- Contactos recebidos, consultas e processos são totais dados pelo escritório e não dependem dos cookies. "
            "Por isso não se calcula uma taxa entre os dois grupos.\n")
