import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";
import { OldPrice, PriceTag, ProductPhoto, Strip, productMeta, tiersOf } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";

const INDENT = ["mr-0", "mr-6 lg:mr-14", "mr-12 lg:mr-28"];

export function FeaturedPerfume({
  product,
  installments,
  href,
}: {
  product: Product;
  installments: number;
  href: string;
}) {
  const tiers = tiersOf(product);
  if (!tiers.length) return null;
  const name = displayName(product);

  return (
    <section aria-labelledby="destaque-title" className="border-t border-line" data-featured>
      <div className="mx-auto grid w-full max-w-[100rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24" data-featured-bottle>
            <Parallax from={-28} to={28}>
              <ProductPhoto p={product} sizes="(min-width: 1024px) 420px, 92vw" className="mx-auto max-w-[17rem] sm:max-w-[26rem]" />
            </Parallax>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-6">
          <p className="font-typed text-xs tracking-[0.12em] text-muted uppercase">{productMeta(product)}</p>
          <h2
            id="destaque-title"
            className="font-wide mt-3 text-[clamp(2.5rem,9vw,5.5rem)] leading-[0.95] font-light tracking-[-0.04em] text-balance"
          >
            {name}, nota por nota
          </h2>
          {product.accords.length ? (
            <p className="mt-6 font-typed text-[0.95rem]">
              <span className="text-muted">acordes: </span>
              {product.accords.join(" · ")}
            </p>
          ) : null}

          <Reveal as="ol" variant="strip" className="mt-10 flex flex-col gap-6 lg:mt-16 lg:gap-10" aria-label={`Notas de ${name}`}>
            {tiers.map((t, i) => (
              <Strip as="li" key={t.label} cut={18} className={INDENT[i]} faceClassName="px-5 py-5 pr-10 lg:px-8 lg:py-7" data-featured-tier={i}>
                <h3 className="font-typed text-xs font-bold tracking-[0.18em] text-muted uppercase">{t.label}</h3>
                <p className="mt-2 font-typed text-[1.125rem] leading-snug lg:text-[1.5rem]">{t.notes.join(" · ")}</p>
              </Strip>
            ))}
          </Reveal>

          <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between lg:mt-16">
            <div>
              {product.old_price_cents != null &&
              product.price_cents != null &&
              product.old_price_cents > product.price_cents ? (
                <OldPrice cents={product.old_price_cents} className="block text-sm" />
              ) : null}
              <PriceTag
                cents={product.price_cents}
                rollKey={`featured-${product.id}`}
                className="block text-[3rem] lg:text-[3.75rem]"
              />
              {installments > 1 && product.price_cents != null ? (
                <p className="mt-2 text-sm text-muted">até {installments}x sem juros</p>
              ) : null}
            </div>
            <a
              href={href}
              data-wa-section="destaque"
              data-wa-product={product.id}
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-ink px-7 font-medium text-paper transition-colors hover:bg-[#33363a]"
            >
              <WhatsAppIcon size={18} />
              Quero o {name}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
