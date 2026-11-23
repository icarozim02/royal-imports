"use client";

import { useRef, useState } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { PriceTag, ProductPhoto, productMeta } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";

export function ProductHighlights({ products, onOpen }: {
  products: Product[];
  onOpen: (p: Product, trigger: HTMLElement) => void;
}) {
  const rail = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState({ start: true, end: false });
  if (products.length < 2) return null;
  const move = (direction: number) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: direction * (el.firstElementChild?.getBoundingClientRect().width ?? el.clientWidth), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return (
    <section className="highlights" aria-labelledby="highlights-title">
      <div className="highlights-heading">
        <h2 id="highlights-title" className="font-wide">De perto. Do seu jeito.</h2>
        <div className="flex gap-2" aria-label="Navegar destaques">
          <button type="button" aria-label="Destaques anteriores" disabled={position.start} onClick={() => move(-1)} className="rail-control"><ArrowIcon className="rotate-180" /></button>
          <button type="button" aria-label="Próximos destaques" disabled={position.end} onClick={() => move(1)} className="rail-control"><ArrowIcon /></button>
        </div>
      </div>
      <ul ref={rail} className="highlight-rail" aria-label="Perfumes em foco" tabIndex={0}
        onScroll={() => { const el = rail.current!; setPosition({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 }); }}
        onKeyDown={e => { if (e.target !== e.currentTarget) return; if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); move(e.key === "ArrowRight" ? 1 : -1); } }}>
        {products.map(p => <li key={p.id}>
          <button type="button" className="highlight-product" onClick={e => onOpen(p, e.currentTarget)}>
            <ProductPhoto p={p} sizes="(min-width: 1024px) 330px, 65vw" />
            <span className="highlight-description"><span className="text-xs text-muted">{productMeta(p)}</span><span className="font-wide text-2xl">{displayName(p)}</span><PriceTag cents={p.price_cents} className="text-2xl" /><span className="mt-2 inline-flex items-center gap-2 text-sm underline">Ver perfume <ArrowIcon size={17} /></span></span>
          </button>
        </li>)}
      </ul>
    </section>
  );
}
