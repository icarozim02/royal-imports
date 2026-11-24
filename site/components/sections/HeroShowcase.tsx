"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { photoPresentation } from "@/lib/images/presentation";
import { ArrowDownIcon, WhatsAppIcon } from "@/components/ui/icons";
import { OldPrice, PriceTag, ProductPhoto, productMeta, tiersOf } from "@/components/ui/product-bits";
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

  const rotate = useSyncExternalStore(subscribe, canRotate, () => false) && count > 1;
  useEffect(() => {
    if (!rotate || held || stopped) return;
    const t = setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1) % count);
      setSwapped(true);
    }, INTERVAL);
    return () => clearInterval(t);
  }, [rotate, held, stopped, count]);

  const slide = slides[index];
  const product = slide?.product ?? null;
  const next = count > 1 ? slides[(index + 1) % count].product : null;
  const surface = product?.image_path ? photoPresentation(product.image_path)?.surface : undefined;
  const specs = product?.specs;
  const strips = !product ? [] : mode === "perfume"
    ? tiersOf(product).map((t) => ({ label: t.label, text: t.notes.join(" · ") }))
    : [
        specs?.speed_kmh != null ? { label: "Velocidade", text: `${specs.speed_kmh} km/h` } : null,
        specs?.range_km != null ? { label: "Autonomia", text: `${specs.range_km} km` } : null,
        specs?.power_w != null ? { label: "Potência", text: `${specs.power_w} W` } : null,
      ].filter((s): s is { label: string; text: string } => s != null);
  const hold = { onMouseEnter: () => setHeld(true), onMouseLeave: () => setHeld(false), onFocus: () => setHeld(true), onBlur: () => setHeld(false) };

  return (
    <>
      {product ? (
        // O palco assume a cor do fundo da foto: foto de estúdio branca não vira um quadrado branco no cinza.
        <figure className="hero-stage" data-hero-stage data-swapped={swapped || undefined} style={surface ? { "--hero-surface": surface } as CSSProperties : undefined} {...hold}>
          <div key={product.id} className="hero-slide">
            <div className="hero-bottle"><ProductPhoto p={product} preload={index === 0} eager={index !== 0} sizes={SIZES} /></div>
            <figcaption className="hero-product-label"><span className="font-typed">{productMeta(product)}</span><span className="font-wide">{displayName(product)}</span></figcaption>
            <ul className="hero-note-rail" aria-label={mode === "perfume" ? "Notas" : "Especificações"}>
              {strips.map((s, i) => <li key={s.label} data-hero-strip={i}>
                <span className="hero-note-label">{s.label}</span><span className="hero-note-text">{s.text}</span>
              </li>)}
            </ul>
          </div>
          {/* Próximo destaque já baixado, para a troca não piscar. Só depois do primeiro giro do relógio. */}
          {rotate && next ? <div className="hero-preload" aria-hidden><ProductPhoto p={next} eager sizes={SIZES} /></div> : null}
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
          <a href={mode === "scooter" ? "#scooters" : "#perfumes"} className="hero-browse">{mode === "scooter" ? "Ver scooters" : "Ver perfumes"}<ArrowDownIcon size={17} /></a>
        </div>
        {count > 1 ? (
          <div className="hero-rotation" role="group" aria-label="Perfumes em destaque">
            {slides.map((s, i) => (
              <button key={s.product.id} type="button" className="hero-dot" aria-label={`Mostrar ${displayName(s.product)}`} aria-current={i === index || undefined}
                onClick={() => { setIndex(i); setSwapped(true); }} />
            ))}
            {rotate ? (
              <button type="button" className="hero-pause" aria-label="Pausar destaques" aria-pressed={stopped} onClick={() => setStopped((v) => !v)}>
                Pausar
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  );
}
