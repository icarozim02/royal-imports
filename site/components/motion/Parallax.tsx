"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { desktopMotion, loadScrollKit } from "@/lib/motion";

/**
 * Deslocamento vertical amarrado ao scroll, só no desktop (≥ 1024 px com mouse).
 * `from`/`to` em px; a janela é a seção que contém o bloco.
 * `fromTop`: a seção começa no topo da página (hero), então o movimento começa no scroll 0
 * e nada pula quando o GSAP chega.
 */
export function Parallax({
  children,
  className,
  from,
  to,
  fromTop = false,
}: {
  children: ReactNode;
  className?: string;
  from: number;
  to: number;
  fromTop?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !desktopMotion()) return;
    let dead = false;
    let revert: (() => void) | undefined;
    loadScrollKit().then(({ gsap }) => {
      if (dead) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { y: from },
          {
            y: to,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: fromTop ? "top top" : "top bottom",
              end: "bottom top",
              scrub: 0.4,
            },
          },
        );
      });
      revert = () => ctx.revert();
    });
    return () => {
      dead = true;
      revert?.();
    };
  }, [from, to, fromTop]);

  return (
    <div ref={ref} className={className} data-parallax>
      {children}
    </div>
  );
}
