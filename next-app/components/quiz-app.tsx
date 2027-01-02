"use client";

import { useEffect, useRef, useState } from "react";
import { mostrarConfirmacao } from "@/lib/mostrar-confirmacao";
import { Icon } from "./icons";
import { NODES } from "@/content/quiz-nodes-data";
import { medir } from "@/lib/medir";
import { whatsappUrl } from "@/lib/site-config";

const colorMap: Record<string, string> = {
  green: "#047857",
  yellow: "#b45309",
  orange: "#ea580c",
  red: "#dc2626",
};

// Atalhos de leitura após o resultado. Não participam na árvore de decisão.
const VIA: Record<string, [string, string]> = {
  menores: ["filhos-menores", "Cidadania para Filhos Menores"],
  maiores: ["filhos-maiores", "Cidadania para Filhos Maiores"],
  netos: ["netos", "Cidadania para Netos"],
  bisnetos: ["bisnetos", "Cidadania para Bisnetos"],
  conjuges: ["conjuges", "Cidadania por Casamento"],
  residencia: ["residencia", "Nacionalidade por Residência"],
};
const readingLinks: Record<string, [string, string]> = {
  result_filho_menor: VIA.menores,
  result_filho_aquisicao_menor: VIA.menores,
  result_filho_maior: VIA.maiores,
  result_neto_via_pai: VIA.maiores,
  result_neto_forte: VIA.netos,
  result_neto_fraco: VIA.netos,
  result_neto_pesquisa: VIA.netos,
  result_bisneto_avo_vivo: VIA.maiores,
  result_bisneto_pai_vivo: VIA.netos,
  result_bisneto_naturalizacao: VIA.bisnetos,
  result_bisneto_art6: VIA.bisnetos,
  result_bisneto_aguardar: VIA.bisnetos,
  result_bisneto_sem_saida: VIA.bisnetos,
  result_bisneto_planear: VIA.bisnetos,
  result_trisavo_bisavo_vivo: VIA.maiores,
  result_trisavo_avo_vivo: VIA.netos,
  result_trisavo_pai_residente: VIA.bisnetos,
  result_conjuge_ok: VIA.conjuges,
  result_conjuge_cedo: VIA.conjuges,
  result_conjuge_1981: VIA.conjuges,
  result_ex_conjuge_pendente: VIA.conjuges,
  result_ex_conjuge_sem_via: VIA.conjuges,
  result_residencia_ok: VIA.residencia,
  result_residencia_quase: VIA.residencia,
  result_residencia_cedo: VIA.residencia,
};

export function QuizApp() {
  const [history, setHistory] = useState<string[]>(["q1"]);
  const [showLead, setShowLead] = useState(false);
  const [leadData, setLeadData] = useState({ name: "", email: "", whatsapp: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);

  const currentKey = history[history.length - 1];
  const currentNode = NODES[currentKey];

  const questionPanel = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    const heading = questionPanel.current?.querySelector<HTMLElement>("h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    questionPanel.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [currentKey]);

  function goTo(key: string) {
    moveFocus.current = true;
    setHistory((prev) => [...prev, key]);
  }

  function goBack() {
    if (history.length > 1) {
      moveFocus.current = true;
      setHistory((prev) => prev.slice(0, -1));
    }
  }

  function restart() {
    moveFocus.current = true;
    setHistory(["q1"]);
    setShowLead(false);
    setSent(false);
    setSendError(false);
  }

  async function handleLead(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setSendError(false);
    try {
      // Mesma access_key Web3Forms já confirmada em produção.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "c310b18f-8bc6-4b53-a42b-73e2b4ae2b60",
          subject: "Novo lead do Quiz de Elegibilidade — ViannaLegal",
          from_name: "ViannaLegal — Quiz de Elegibilidade",
          name: leadData.name,
          email: leadData.email,
          whatsapp: leadData.whatsapp,
          resultado: currentKey,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Falha no envio");
      medir("quiz_enviado");
      setSent(true);
    } catch {
      // Nunca mostrar "recebemos" quando o envio falhou: o contato perdia-se sem
      // ninguém saber. O WhatsApp continua disponível como alternativa.
      setSendError(true);
    }
    setSending(false);
  }

  const totalSteps = 5;
  const progress = Math.min(Math.round(((history.length - 1) / totalSteps) * 100), 95);
  const isResult = currentNode?.kind === "result";

  if (!currentNode) return null;

  return (
    <div ref={questionPanel} className="quiz-interaction">
      {!isResult && (
        <div className="quiz-progress-row">
          <span>Progresso</span>
          <progress className="quiz-progress" value={progress} max={100} aria-label="Progresso estimado do quiz" />
          <span>{progress}%</span>
        </div>
      )}

      {currentNode.kind === "question" && (
        <div className="quiz-card">
          <p className="quiz-category">{currentNode.category}</p>
          <h2 style={{ marginTop: 0 }}>{currentNode.text}</h2>
          {currentNode.hint && <p style={{ fontSize: "0.9rem", color: "#666" }}>{currentNode.hint}</p>}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1rem" }}>
            {currentNode.options.map((opt, i) => (
              <button key={i} onClick={() => goTo(opt.next)} className="quiz-option-button">
                {currentKey === "q1" && <Icon name={opt.next === "q_descendencia" ? "descendencia" : "residencia"} size={32} />}
                <span className="quiz-emoji" aria-hidden="true">{opt.icon}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentNode.kind === "comparison" && (
        <div>
          <div className="quiz-card">
            <p className="quiz-category">{currentNode.category}</p>
            <h2 style={{ marginTop: 0 }}>{currentNode.text}</h2>
            {currentNode.subtitle && <p style={{ fontSize: "0.9rem", color: "#666" }}>{currentNode.subtitle}</p>}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "1rem" }}>
            {currentNode.options.map((opt, i) => (
              <button key={i} onClick={() => goTo(opt.next)} className="quiz-comparison-button">
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                  <span className="quiz-emoji" aria-hidden="true">{opt.icon}</span>
                  <strong>{opt.label}</strong>
                  <span style={{ fontSize: "0.75rem", background: "#f6f3ea", padding: "0.15rem 0.5rem", borderRadius: "999px" }}>
                    {opt.tag}
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", fontSize: "0.9rem" }}>
                  <div>
                    <p style={{ fontWeight: 600, color: "#047857", margin: "0 0 0.4rem" }}>Vantagens</p>
                    <ul style={{ margin: 0, paddingLeft: "1rem" }}>
                      {opt.pros.map((p, j) => (
                        <li key={j}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: "#b45309", margin: "0 0 0.4rem" }}>Desvantagens</p>
                    <ul style={{ margin: 0, paddingLeft: "1rem" }}>
                      {opt.cons.map((c, j) => (
                        <li key={j}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {currentNode.kind === "result" &&
        (() => {
          const r = currentNode;
          const service = readingLinks[currentKey];
          const validRelated = r.relatedArticles ?? [];
          return (
            <div>
              <div style={{ border: `2px solid ${colorMap[r.type]}`, borderRadius: "1rem", padding: "1.5rem" }}>
                <div style={{ display: "flex", gap: "1rem", marginBottom: "0.75rem" }}>
                  <span className="quiz-emoji" aria-hidden="true">{r.icon}</span>
                  <div>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", opacity: 0.7 }}>
                      {r.tag}
                    </span>
                    <h2 style={{ margin: "0.25rem 0 0" }}>{r.title}</h2>
                  </div>
                </div>
                <p>{r.desc}</p>
              </div>

              {r.docs.length > 0 && (
                <div className="quiz-card" style={{ marginTop: "1rem" }}>
                  <p style={{ fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase" }}>
                    Documentos típicos para este perfil
                  </p>
                  <ul>
                    {r.docs.map((doc, i) => (
                      <li key={i}>{doc}</li>
                    ))}
                  </ul>
                </div>
              )}

              <nav className="quiz-resources" aria-label="Recursos relacionados">
                <a href={service ? "/cidadania-portuguesa/" + service[0] : "/cidadania-portuguesa"}>
                  <Icon name="biblioteca" size={24} />{service?.[1] ?? "Vias de nacionalidade"}
                </a>
                {r.docs.length > 0 && (
                  <a href="/quanto-custa#calculadora-documentos">
                    <Icon name="custos" size={24} />Calculadora de certidões e apostilas
                  </a>
                )}
              </nav>

              {validRelated.length > 0 && (
                <div className="quiz-card" style={{ marginTop: "1rem" }}>
                  <p style={{ fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase" }}>
                    Artigos relacionados ao seu perfil
                  </p>
                  {validRelated.map((a) => (
                    <p key={a.slug}>
                      <a href={`/blog/${a.slug}`}>{a.title} →</a>
                    </p>
                  ))}
                </div>
              )}

              <div style={{ background: "#163c2c", color: "#fff", borderRadius: "1rem", padding: "1.5rem", marginTop: "1rem" }}>
                {!sent ? (
                  <>
                    <h3 style={{ marginTop: 0, color: "var(--paper)" }}>Quer uma avaliação do seu caso?</h3>
                    <p style={{ opacity: 0.85, fontSize: "0.9rem" }}>
                      A Kathia Vianna analisa o seu perfil e responde ao seu contato.
                    </p>
                    {!showLead ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        <button
                          onClick={() => setShowLead(true)}
                          style={{ background: "#fff", color: "#163c2c", fontWeight: 700, padding: "0.75rem", borderRadius: "0.75rem", border: "none", cursor: "pointer" }}
                        >
                          Quero avaliação por e-mail
                        </button>
                        <a
                          href={whatsappUrl("Olá Kathia, fiz o quiz no site e gostaria de uma análise do meu caso.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ background: "var(--gold)", color: "var(--brand)", fontWeight: 700, padding: "0.75rem", borderRadius: "0.75rem", textAlign: "center", textDecoration: "none" }}
                        >
                          Falar no WhatsApp
                        </a>
                      </div>
                    ) : (
                      <form onSubmit={handleLead} style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                        <input
                          type="text"
                          aria-label="Seu nome"
                          placeholder="Seu nome"
                          autoFocus
                          required
                          maxLength={100}
                          value={leadData.name}
                          onChange={(e) => setLeadData((p) => ({ ...p, name: e.target.value }))}
                          style={{ padding: "0.6rem", borderRadius: "0.6rem", border: "1px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.1)", color: "#fff" }}
                        />
                        <input
                          type="email"
                          aria-label="Seu e-mail"
                          placeholder="Seu e-mail"
                          required
                          maxLength={200}
                          value={leadData.email}
                          onChange={(e) => setLeadData((p) => ({ ...p, email: e.target.value }))}
                          style={{ padding: "0.6rem", borderRadius: "0.6rem", border: "1px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.1)", color: "#fff" }}
                        />
                        <input
                          type="tel"
                          aria-label="WhatsApp (opcional)"
                          placeholder="WhatsApp (opcional)"
                          maxLength={20}
                          value={leadData.whatsapp}
                          onChange={(e) => setLeadData((p) => ({ ...p, whatsapp: e.target.value }))}
                          style={{ padding: "0.6rem", borderRadius: "0.6rem", border: "1px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.1)", color: "#fff" }}
                        />
                        <button
                          type="submit"
                          disabled={sending}
                          style={{ background: "#fff", color: "#163c2c", fontWeight: 700, padding: "0.75rem", borderRadius: "0.75rem", border: "none", cursor: "pointer" }}
                        >
                          {sending ? "Enviando…" : "Enviar e receber análise"}
                        </button>
                        {sendError && (
                          <p role="alert" style={{ fontSize: "0.85rem", margin: 0 }}>
                            Não foi possível enviar agora. Tente de novo ou{" "}
                            <a
                              href={whatsappUrl("Olá Kathia, fiz o quiz no site e gostaria de uma análise do meu caso.")}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: "#fff", textDecoration: "underline" }}
                            >
                              fale por WhatsApp
                            </a>
                            .
                          </p>
                        )}
                        <p style={{ fontSize: "0.75rem", opacity: 0.8, margin: 0 }}>
                          Os dados servem só para responder ao seu pedido.{" "}
                          <a href="/politica-privacidade" style={{ color: "#fff" }}>
                            Política de Privacidade
                          </a>
                        </p>
                      </form>
                    )}
                  </>
                ) : (
                  <div role="status" tabIndex={-1} ref={mostrarConfirmacao} style={{ textAlign: "center" }}>
                    <p style={{ fontWeight: 700, fontSize: "1.1rem" }}>Recebemos o seu contato!</p>
                    <p style={{ opacity: 0.85, fontSize: "0.9rem" }}>
                      A Kathia vai analisar o seu caso e entrar em contato.
                    </p>
                  </div>
                )}
              </div>

              <p style={{ fontSize: "0.8rem", color: "#666", textAlign: "center", marginTop: "1rem" }}>
                Este resultado é indicativo e não substitui análise jurídica. Cada caso tem
                especificidades que podem alterar o diagnóstico.
              </p>
            </div>
          );
        })()}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem" }}>
        <button onClick={goBack} disabled={history.length <= 1} className="quiz-nav-button">
          ← Voltar
        </button>
        {isResult && (
          <button onClick={restart} className="quiz-nav-button">
            Refazer o quiz
          </button>
        )}
      </div>
    </div>
  );
}
