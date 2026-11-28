import type { Metadata } from "next";
import { Archivo, Gelasio } from "next/font/google";
import { canIndexSite, siteOrigin } from "@/lib/site-origin";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

// Assinatura "ROYAL": Gelasio tem as métricas da Georgia (DESIGN.md) e existe no
// Android, onde a Georgia não está instalada. Sem preload: não disputa o LCP.
const gelasio = Gelasio({
  variable: "--font-gelasio",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const TITLE = "Royal Imports | Perfume árabe original em Planaltina-DF";
const DESCRIPTION = "Perfumes árabes originais. Loja física em Planaltina-DF e envio rastreado. Escolha no site e converse pelo WhatsApp.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // A imagem vem de app/opengraph-image.tsx.
  openGraph: { type: "website", locale: "pt_BR", siteName: "Royal Imports", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  ...(siteOrigin() ? { metadataBase: new URL(siteOrigin()!), alternates: { canonical: siteOrigin()! } } : {}),
  robots: { index: canIndexSite(), follow: canIndexSite() },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${gelasio.variable} h-full antialiased`}
      // A vitrine injeta seu boot de movimento; o painel não carrega esse código.
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
