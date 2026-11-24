"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Botão fixo do WhatsApp. Fica escondido enquanto os CTAs do hero estão na tela,
 * para nunca cobrir "Ver perfumes" / "Chamar no WhatsApp" na primeira dobra.
 */
export function WhatsAppFab({ href }: { href: string }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const ctas = document.querySelector("[data-hero-ctas]");
    // O hero sempre renderiza os CTAs nesta página; sem eles o botão fica escondido.
    if (!ctas) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    io.observe(ctas);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={href}
      data-wa-section="flutuante"
      aria-label="Chamar no WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      data-whatsapp-fab
      data-hidden={hidden || undefined}
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full bg-ink text-paper shadow-[0_8px_24px_-6px_rgb(30_32_35/0.45)] transition-[opacity,translate,visibility] duration-200 hover:-translate-y-0.5 sm:right-6 sm:bottom-6 ${
        hidden ? "invisible translate-y-3 opacity-0" : "visible opacity-100"
      }`}
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
