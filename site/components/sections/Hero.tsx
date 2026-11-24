import { Fragment, type CSSProperties } from "react";
import { ArrowDownIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PriceTag, OldPrice, ProductPhoto, productMeta, tiersOf } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";

export function Hero({ mode, product, title, text, installments, whatsapp }: {
  mode: "perfume" | "scooter"; product: Product | null; title: string;
  text: string; installments: number | null; whatsapp: string;
}) {
  const specs = product?.specs;
  const strips = !product ? [] : mode === "perfume"
    ? tiersOf(product).map(t => ({ label: t.label, text: t.notes.join(" · ") }))
    : [
        specs?.speed_kmh != null ? { label: "Velocidade", text: `${specs.speed_kmh} km/h` } : null,
        specs?.range_km != null ? { label: "Autonomia", text: `${specs.range_km} km` } : null,
        specs?.power_w != null ? { label: "Potência", text: `${specs.power_w} W` } : null,
      ].filter((s): s is { label: string; text: string } => s != null);
  const words = title.split(" ");
  return (
    <section id="topo" aria-labelledby="hero-title" className="royal-hero">
      <div className="hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title" aria-label={title} className="font-wide hero-title">
            {words.map((word, i) => <Fragment key={i}>{i > 0 ? " " : null}<span data-hero-word aria-hidden style={{ "--d": `${Math.min(i * 25, 200)}ms` } as CSSProperties}>{word}</span></Fragment>)}
          </h1>
          <p className="hero-description">{text}</p>
        </div>
        {product ? (
          <figure className="hero-stage" data-hero-stage>
            <span className="hero-campaign-name font-wide" aria-hidden="true">{displayName(product)}</span>
            <div className="hero-bottle"><ProductPhoto p={product} preload sizes="(min-width: 1600px) 420px, (min-width: 1024px) 32vw, (min-width: 768px) 210px, 180px" /></div>
            <figcaption className="hero-product-label"><span className="font-typed">{productMeta(product)}</span><span className="font-wide">{displayName(product)}</span></figcaption>
            <ul className="hero-note-rail" aria-label={mode === "perfume" ? "Notas" : "Especificações"}>
              {strips.map((s, i) => <li key={s.label} data-hero-strip={i}>
                <span className="hero-note-label">{s.label}</span><span className="hero-note-text">{s.text}</span>
              </li>)}
            </ul>
          </figure>
        ) : null}
        <div className="hero-decision">
          {product ? <div className="hero-price" data-hero-price>
            {product.old_price_cents != null && product.price_cents != null && product.old_price_cents > product.price_cents ? <OldPrice cents={product.old_price_cents} className="block mb-1" /> : null}
            <PriceTag cents={product.price_cents} className="block hero-price-value" />
            {installments && installments > 1 && product.price_cents != null ? <p className="mt-2 text-sm text-muted">até {installments}x sem juros</p> : null}
          </div> : null}
          <div className="hero-actions" data-hero-ctas>
            <a href={whatsapp} className="royal-button" data-wa-section="hero" data-wa-product={product?.id}><WhatsAppIcon size={18} />{product ? `Quero ${mode === "scooter" ? "esta" : "este"}` : "Chamar no WhatsApp"}</a>
            <a href={mode === "scooter" ? "#scooters" : "#perfumes"} className="hero-browse">{mode === "scooter" ? "Ver scooters" : "Ver perfumes"}<ArrowDownIcon size={17} /></a>
          </div>
        </div>
      </div>
      <div className="hero-service"><span>Produtos 100% originais</span><span>Loja física em Planaltina-DF</span><span>Envio rápido e rastreado</span></div>
    </section>
  );
}
