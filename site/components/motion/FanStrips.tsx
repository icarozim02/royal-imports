"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { desktopMotion, loadScrollKit } from "@/lib/motion";

/** Quanto cada fita do leque abre a mais até o hero sair da tela (graus, px). */
const OPEN = [
  { r: -4, y: -6 },
  { r: -0.8, y: 0 },
  { r: 4.5, y: 8 },
];

/**
 * Lista de fitas do hero. No desktop o leque abre mais conforme o scroll (scrub).
 * O giro base vem da propriedade CSS `rotate` (classes do Tailwind) e a entrada usa
 * `rotate`/`translate`; aqui só se escreve `transform`, que soma por cima sem
 * disputar com nenhuma das duas.
 */
export function FanStrips({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || !desktopMotion()) return;
    const strips = Array.from(list.querySelectorAll<HTMLElement>("[data-hero-strip]"));
    let dead = false;
    let revert: (() => void) | undefined;
    loadScrollKit().then(({ gsap }) => {
      if (dead) return;
      const state = { p: 0 };
      const ctx = gsap.context(() => {
        gsap.to(state, {
          p: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list.closest("section") ?? list,
            start: "top top",
            end: "70% top",
            scrub: 0.5,
          },
          onUpdate: () => {
            strips.forEach((s, i) => {
              const o = OPEN[i] ?? OPEN[OPEN.length - 1];
              s.style.transform = `translateY(${(o.y * state.p).toFixed(2)}px) rotate(${(o.r * state.p).toFixed(3)}deg)`;
            });
          },
        });
      });
      revert = () => {
        ctx.revert();
        strips.forEach((s) => (s.style.transform = ""));
      };
    });
    return () => {
      dead = true;
      revert?.();
    };
  }, []);

  return (
    <ul ref={ref} className={className} aria-label={label}>
      {children}
    </ul>
  );
}
