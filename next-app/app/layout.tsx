import { CtaBand } from "@/components/page-hero";
import { whatsappUrl } from "@/lib/site-config";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL } from "@/lib/seo";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { CookieConsent } from "@/components/cookie-consent";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  manifest: "/manifest.json",
  other: { "theme-color": "#0f2d23" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="skip-link">Saltar para o conteúdo</a>
        <SiteHeader />
        <div id="conteudo" tabIndex={-1}>{children}</div>
        <CtaBand whatsapp={whatsappUrl()} />
        <SiteFooter />
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
