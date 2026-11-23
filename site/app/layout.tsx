import type { Metadata } from "next";
import { Archivo, Courier_Prime } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MOTION_BOOT } from "@/lib/motion";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Royal Imports | Perfume árabe original em Planaltina-DF",
  description: "Perfume árabe original com o melhor preço da região. Loja física em Planaltina-DF e envio rastreado. Escolha no site e fecha no WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${courierPrime.variable} h-full antialiased`}
      // O boot abaixo põe html.motion-ok antes da primeira pintura.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
