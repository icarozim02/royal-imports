"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Os filhos diretos entram em sequência (fade + deslize curto) quando o bloco
 * aparece na tela, uma vez só. O estado escondido mora no CSS, sob html.motion-ok;
 * sem JS ou com movimento reduzido, nada fica escondido.
 *
 * variant "strip": as fitas entram deslizando da esquerda, como papel puxado.
 */
export function Reveal({
  as = "div",
  variant = "up",
  className,
  children,
  ...rest
}: {
  as?: "div" | "ul" | "ol";
  variant?: "up" | "strip";
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  // div/ul/ol têm a mesma interface aqui: só observamos o elemento.
  const ref = useRef<HTMLDivElement>(null);
  const Tag = as as "div";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.setAttribute("data-in", "");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} data-reveal={variant} {...rest}>
      {children}
    </Tag>
  );
}
