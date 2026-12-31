import { NAV_ITEMS, SOCIAL_LINKS } from "@/lib/site-config";
import { CookiePrefsButton } from "@/components/cookie-consent";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-width footer-grid">
        <div>
          <p className="footer-brand">
            Kathia Vianna <span>— Advogada</span>
          </p>
          <p>Kathia Vianna, advogada inscrita na Ordem dos Advogados de Portugal, n.º 56666p.</p>
          <p>Lisboa e Porto</p>
          <ul className="footer-social" aria-label="Redes sociais">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer me">{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-title">Navegação</p>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="/politica-privacidade">Política de Privacidade</a>
            </li>
            <li>
              <a href="/informacoes-legais">Informações Legais</a>
            </li>
            <li>
              <CookiePrefsButton />
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-title">Aviso</p>
          <p className="footer-note">
            Todos os prazos deste site baseiam-se em informação do IRN (quadros de outubro de 2026 do Arquivo Central do Porto e da Conservatória dos Registos Centrais). Variam consoante o serviço que analisa o pedido.
          </p>
          <p className="footer-note">
            Conteúdo informativo — não constitui aconselhamento jurídico para um caso concreto.
          </p>
        </div>
      </div>
    </footer>
  );
}
