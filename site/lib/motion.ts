/**
 * Movimento da home. Regra de ouro: o HTML do servidor já é o estado final.
 * Estados iniciais escondidos só existem sob `html.motion-ok`, classe que o script
 * de boot põe antes da primeira pintura (e nunca com prefers-reduced-motion).
 * Sem JS, ou se o JS demorar demais, a página aparece inteira e parada.
 */

export const MOTION_CLASS = "motion-ok";
export const READY_ATTR = "data-motion-ready";

/** Tela grande com mouse: único lugar com parallax, leque no scroll e Lenis. */
export const DESKTOP_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/** Mesmas curvas do globals.css (--ease-out / --ease-drawer). */
export const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

/**
 * Script inline do <head>. Se a hidratação não marcar `data-motion-ready` em 4 s,
 * tira a classe e mostra tudo sem animação.
 */
export const MOTION_BOOT = `(function(){try{var d=document.documentElement;if(window.matchMedia("${REDUCED_QUERY}").matches)return;d.classList.add("${MOTION_CLASS}");setTimeout(function(){if(!d.hasAttribute("${READY_ATTR}"))d.classList.remove("${MOTION_CLASS}")},4000)}catch(e){}})()`;

export function motionOn(): boolean {
  return (
    typeof window !== "undefined" &&
    document.documentElement.classList.contains(MOTION_CLASS) &&
    !window.matchMedia(REDUCED_QUERY).matches
  );
}

export function desktopMotion(): boolean {
  return motionOn() && window.matchMedia(DESKTOP_QUERY).matches;
}

type ScrollKit = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};
let kit: Promise<ScrollKit> | null = null;

/** GSAP + ScrollTrigger sob demanda: só baixa no desktop, fora do bundle inicial. */
export function loadScrollKit(): Promise<ScrollKit> {
  kit ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
  });
  return kit;
}
