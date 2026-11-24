"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { photoPresentation } from "@/lib/images/presentation";
import { ArrowDownIcon, ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";
import { OldPrice, PriceTag, ProductPhoto, productMeta } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";

export type HeroSlide = { product: Product; installments: number; whatsapp: string };

const SIZES = "(min-width: 1600px) 420px, (min-width: 1024px) 32vw, (min-width: 768px) 210px, 180px";
const INTERVAL = 6000;
const REDUCED = "(prefers-reduced-motion: reduce)";
// No servidor não gira (false); no navegador gira se o sistema não pede movimento reduzido.
const subscribe = (cb: () => void) => { const m = matchMedia(REDUCED); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
const canRotate = () => !matchMedia(REDUCED).matches;

/**
 * Palco do topo: gira os perfumes marcados como Destaque no painel (ordem do ranking).
 * O servidor sempre pinta o primeiro (LCP estável); a troca só começa no navegador,
 * pausa com mouse/foco, na aba escondida e no botão, e não gira com movimento reduzido.
 */
export function HeroShowcase({ mode, slides, general }: { mode: "perfume" | "scooter"; slides: HeroSlide[]; general: string }) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false); // mouse ou foco dentro do topo
  const [stopped, setStopped] = useState(false); // botão pausar
  const [swapped, setSwapped] = useState(false);
  const count = slides.length;
  const stageRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);
  const [onscreen, setOnscreen] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnscreen(entry.isIntersecting), { threshold: 0.1 });
    if (stageRef.current) observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);
  const move = (delta: number) => { setIndex(i => (i + delta + count) % count); setSwapped(true); };

  const rotate = useSyncExternalStore(subscribe, canRotate, () => false) && count > 1;
  useEffect(() => {
    if (!rotate || held || stopped || !onscreen) return;
    const t = setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1) % count);
      setSwapped(true);
    }, INTERVAL);
    return () => clearInterval(t);
  }, [rotate, held, stopped, onscreen, count]);

  const slide = slides[index];
  const product = slide?.product ?? null;
  const next = count > 1 ? slides[(index + 1) % count].product : null;
  const surface = product?.image_path ? photoPresentation(product.image_path)?.surface : undefined;
  const hold = { onMouseEnter: () => setHeld(true), onMouseLeave: () => setHeld(false), onFocus: () => setHeld(true), onBlur: () => setHeld(false) };

  return (
    <>
      {product ? (
        // O palco assume a cor do fundo da foto: foto de estúdio branca não vira um quadrado branco no cinza.
        <figure ref={stageRef} className="hero-stage" onTouchStart={event => { touchX.current = event.touches[0].clientX; }} onTouchEnd={event => { const start = touchX.current; touchX.current = null; if (start != null && count > 1 && Math.abs(start - event.changedTouches[0].clientX) > 50) move(start > event.changedTouches[0].clientX ? 1 : -1); }} onTouchCancel={() => { touchX.current = null; }} data-hero-stage data-swapped={swapped || undefined} style={surface ? { "--hero-surface": surface } as CSSProperties : undefined} {...hold}>
          <div key={product.id} className="hero-slide">
            <div className="hero-bottle"><ProductPhoto p={product} preload={index === 0} eager={index !== 0} sizes={SIZES} /></div>
            <figcaption className="hero-product-label"><span className="font-typed">{productMeta(product)}</span><span className="font-wide">{displayName(product)}</span></figcaption>

          </div>
          {/* Próximo destaque já baixado, para a troca não piscar. Baixa sem prioridade alta, após a hidratação. */}
          {onscreen && next ? <div className="hero-preload" aria-hidden><ProductPhoto p={next} eager sizes={SIZES} /></div> : null}
        </figure>
      ) : null}
      <div className="hero-decision" {...hold}>
        {product ? <div key={product.id} className="hero-price" data-hero-price>
          {product.old_price_cents != null && product.price_cents != null && product.old_price_cents > product.price_cents ? <OldPrice cents={product.old_price_cents} className="block mb-1" /> : null}
          <PriceTag cents={product.price_cents} className="block hero-price-value" />
          {slide.installments > 1 && product.price_cents != null ? <p className="mt-2 text-sm text-muted">até {slide.installments}x sem juros</p> : null}
        </div> : null}
        <div className="hero-actions" data-hero-ctas>
          <a href={slide?.whatsapp ?? general} className="royal-button" data-wa-section="hero" data-wa-product={product?.id}><WhatsAppIcon size={18} />{product ? `Quero ${mode === "scooter" ? "esta" : "este"}` : "Chamar no WhatsApp"}</a>
          <a href={mode === "scooter" ? "#scooters" : "#perfumes"} className="hero-browse">{mode === "scooter" ? "Ver scooters" : "Explorar perfumes"}<ArrowDownIcon size={17} /></a>
        </div>
        {count > 1 ? (
          <div className="hero-rotation" role="group" aria-label="Perfumes em destaque">
            <button type="button" className="hero-arrow hero-arrow-prev" aria-label="Perfume anterior" onClick={() => move(-1)}><ArrowIcon size={19} /></button>
            {slides.map((s, i) => (
              <button key={s.product.id} type="button" className="hero-dot" aria-label={`Mostrar ${displayName(s.product)}`} aria-current={i === index || undefined}
                onClick={() => { setIndex(i); setSwapped(true); }} />
            ))}
            <button type="button" className="hero-arrow" aria-label="Próximo perfume" onClick={() => move(1)}><ArrowIcon size={19} /></button>
            {rotate ? (
              <button type="button" className="hero-pause" aria-label={stopped ? "Retomar destaques" : "Pausar destaques"} aria-pressed={stopped} onClick={() => setStopped((v) => !v)}>
                {stopped ? "Retomar" : "Pausar"}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  );
}
