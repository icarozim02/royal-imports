"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/** Nome do evento no Vercel Web Analytics (sem cookie, sem dado pessoal). */
export const WHATSAPP_EVENT = "whatsapp_click";

// Um ouvinte só para todos os botões do WhatsApp: cada link diz de onde veio
// (data-wa-section) e, se for de um perfume, qual (data-wa-product).
export function WhatsAppTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (!link) return;
      track(WHATSAPP_EVENT, {
        section: link.dataset.waSection ?? "outro",
        product: link.dataset.waProduct ?? null,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
