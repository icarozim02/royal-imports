"use client";

import { useEffect } from "react";
import { READY_ATTR, motionOn } from "@/lib/motion";

/**
 * Rolagem suave da roda do mouse (Lenis). No toque o Lenis padrão já deixa a
 * rolagem nativa; aqui ele nem baixa em tela de toque nem com movimento reduzido.
 * Também marca a página como hidratada (o boot do <head> espera por isso).
 */
export function SmoothScroll() {
  useEffect(() => {
    document.documentElement.setAttribute(READY_ATTR, "");
    if (!motionOn() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let dead = false;
    let destroy: (() => void) | undefined;
    import("lenis").then(({ default: Lenis }) => {
      if (dead) return;
      const lenis = new Lenis({
        autoRaf: true,
        // A gaveta (<dialog>) rola sozinha; o Lenis não mexe nela.
        prevent: (node) => node.closest("dialog") != null,
      });
      destroy = () => lenis.destroy();
    });
    return () => {
      dead = true;
      destroy?.();
    };
  }, []);

  return null;
}
