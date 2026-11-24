import type { Metadata } from "next";
import { Archivo, Courier_Prime, Gelasio } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { WhatsAppTracking } from "@/components/analytics/WhatsAppTracking";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MOTION_BOOT } from "@/lib/motion";
import { headers } from "next/headers";
import { canIndexSite, siteOrigin } from "@/lib/site-origin";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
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
const DESCRIPTION = "Perfume árabe original com o melhor preço da região. Loja física em Planaltina-DF e envio rastreado. Escolha no site e fecha no WhatsApp.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // A imagem vem de app/opengraph-image.tsx.
  openGraph: { type: "website", locale: "pt_BR", siteName: "Royal Imports", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  ...(siteOrigin() ? { metadataBase: new URL(siteOrigin()!), alternates: { canonical: siteOrigin()! } } : {}),
  robots: { index: canIndexSite(), follow: canIndexSite() },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${courierPrime.variable} ${gelasio.variable} h-full antialiased`}
      // O boot abaixo põe html.motion-ok antes da primeira pintura.
      suppressHydrationWarning
    >
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <SmoothScroll />
        <WhatsAppTracking />
        {/* Só na Vercel: o script sai de /_vercel/insights (mesma origem, liberado pela CSP).
            Fora dela o endereço não existe e daria 404 no console. */}
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
