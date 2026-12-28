"use client";

import { useEffect, useState } from "react";
import { medirContacto } from "@/lib/medir";

const GA_ID = "G-HLQ0ZPK4BP";
const KEY = "vl-cookie-consent";
const OPEN_EVENT = "vl-open-cookie-prefs";

type Choice = "granted" | "denied";

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function loadAnalytics() {
  if (document.getElementById("ga4-loader")) return;
  const w = window as unknown as { dataLayer: unknown[]; gtag?: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
  const s = document.createElement("script");
  s.id = "ga4-loader";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

// Aviso discreto, sem sobreposição nem bloqueio da leitura. Quem o ignora e
// continua a ler não é medido: o Google Analytics só carrega depois de «Aceitar».
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const c = readChoice();
    if (c === "granted") loadAnalytics();
    const frame = c === null ? requestAnimationFrame(() => setOpen(true)) : null;
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  useEffect(() => {
    // Um só ouvinte cobre todas as ligações de WhatsApp do site.
    const clique = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href*="wa.me/"]')) medirContacto("whatsapp");
    };
    document.addEventListener("click", clique);
    return () => document.removeEventListener("click", clique);
  }, []);

  function choose(c: Choice) {
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* sem armazenamento: a escolha vale só nesta página */
    }
    if (c === "granted") loadAnalytics();
    else if (document.getElementById("ga4-loader")) window.location.reload();
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div className="cookie-card" role="region" aria-label="Preferência de cookies">
      <p>
        Usamos o Google Analytics, só com a sua permissão, para saber que páginas ajudam.{" "}
        <a href="/politica-privacidade#cookies">Saiba mais</a>
      </p>
      <div className="cookie-actions">
        <button type="button" onClick={() => choose("denied")}>Recusar</button>
        <button type="button" onClick={() => choose("granted")}>Aceitar</button>
      </div>
    </div>
  );
}

export function CookiePrefsButton() {
  return (
    <button type="button" className="cookie-prefs" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Preferências de cookies
    </button>
  );
}
