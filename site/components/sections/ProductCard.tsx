import { WhatsAppIcon } from "@/components/ui/icons";
import { OldPrice, PriceTag, ProductPhoto, Strip, productMeta } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";

/** O que vai datilografado na fita do card: acordes; sem acordes, as notas de topo. */
function stripLine(p: Product): { label: string | null; items: string[] } | null {
  if (p.accords.length) return { label: null, items: p.accords.slice(0, 3) };
  if (p.notes_top.length) return { label: "topo", items: p.notes_top.slice(0, 3) };
  return null;
}

export function ProductCard({
  p,
  installments,
  href,
  onOpen,
}: {
  p: Product;
  installments: number;
  href: string;
  onOpen: (p: Product, trigger: HTMLElement) => void;
}) {
  const soldOut = p.status === "esgotado";
  const promo = p.old_price_cents != null && p.price_cents != null && p.old_price_cents > p.price_cents;
  const strip = stripLine(p);

  return (
    <article
      data-product-card
      data-line={p.line}
      data-gender={p.gender ?? ""}
      data-status={p.status}
      className="group relative flex w-full flex-col outline-offset-4 outline-ink has-[[data-open]:focus-visible]:outline-2"
    >
      <div className="relative">
        <ProductPhoto
          p={p}
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
          nameClassName="text-[clamp(1.35rem,6vw,2rem)]"
        />
        {soldOut ? (
          <span className="pointer-events-none absolute top-3 left-0 z-10 bg-ink px-2.5 py-1 font-typed text-xs tracking-[0.1em] text-paper uppercase">
            Esgotado
          </span>
        ) : promo ? (
          <span className="pointer-events-none absolute top-3 left-0 z-10 border border-gold bg-strip px-2.5 py-1 font-typed text-xs tracking-[0.1em] uppercase">
            Promoção
          </span>
        ) : null}
        {strip ? (
          <Strip
            cut={10}
            className="pointer-events-none mt-3"
            faceClassName="px-2.5 py-1.5 pr-5"
            data-card-strip=""
          >
            {/* Uma linha só: fita de duas linhas desalinhava nome e preço entre os cards. */}
            <span className="block truncate font-typed text-[0.75rem] leading-tight lg:text-[0.8125rem]">
              {strip.label ? <span className="text-muted">{strip.label}: </span> : null}
              {strip.items.map((t, i) => (
                // No celular a fita leva só dois itens, para não cobrir a foto.
                <span key={t} className={i === 2 ? "max-sm:hidden" : undefined}>
                  {i > 0 ? " · " : ""}
                  {t}
                </span>
              ))}
            </span>
          </Strip>
        ) : null}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="font-typed text-[0.75rem] tracking-[0.06em] text-muted">{productMeta(p)}</p>
        <h3 className="mt-1 text-[1.0625rem] leading-snug font-medium text-pretty lg:text-lg">
          <button
            type="button"
            data-open
            onClick={(e) => onOpen(p, e.currentTarget)}
            className="text-left after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none"
          >
            {displayName(p)}
            <span className="sr-only">: ver notas</span>
          </button>
        </h3>
        <div className="mt-auto pt-3">
          {promo && p.old_price_cents != null ? <OldPrice cents={p.old_price_cents} className="block text-sm" /> : null}
          <PriceTag cents={p.price_cents} rollKey={`card-${p.id}`} className="block text-[1.55rem] lg:text-[1.9rem]" />
          {installments > 1 && p.price_cents != null ? (
            <p className="mt-1.5 text-[0.8125rem] text-muted">até {installments}x sem juros</p>
          ) : null}
        </div>
        <a
          href={href}
          data-wa-section="vitrine"
          data-wa-product={p.id}
          className="relative z-10 mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-ink px-3 text-[0.9375rem] font-medium text-paper transition-colors hover:bg-[#33363a]"
        >
          <WhatsAppIcon size={17} />
          Quero este
          <span className="sr-only">: {displayName(p)}</span>
        </a>
      </div>
    </article>
  );
}
