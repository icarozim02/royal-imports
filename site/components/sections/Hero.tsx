import { Fragment, type CSSProperties } from "react";
import { FanStrips } from "@/components/motion/FanStrips";
import { Parallax } from "@/components/motion/Parallax";
import { ArrowDownIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PriceTag, OldPrice, ProductPhoto, Strip, productMeta, tiersOf } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";

type Line = { label: string; text: string };

function scooterSpecs(p: Product): Line[] {
  const s = p.specs ?? {};
  const out: Line[] = [];
  if (s.speed_kmh != null) out.push({ label: "Velocidade", text: `${s.speed_kmh} km/h` });
  if (s.range_km != null) out.push({ label: "Autonomia", text: `${s.range_km} km` });
  if (s.power_w != null) out.push({ label: "Potência", text: `${s.power_w} W` });
  return out;
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Stagger das palavras do título: no máximo 200 ms do 1º ao último, para a entrada fechar em ~600 ms. */
function wordDelays(count: number): number[] {
  const step = Math.min(35, 200 / Math.max(1, count - 1));
  return Array.from({ length: count }, (_, i) => Math.round(i * step));
}

const FAN = ["md:-rotate-[5deg] -rotate-[3deg]", "md:-rotate-[0.6deg] rotate-0", "md:rotate-[4deg] rotate-[2.5deg]"];

export function Hero({
  mode,
  product,
  title,
  text,
  installments,
  whatsapp,
}: {
  mode: "perfume" | "scooter";
  product: Product | null;
  title: string;
  text: string;
  installments: number | null;
  whatsapp: string;
}) {
  const strips: Line[] = !product
    ? []
    : mode === "scooter"
      ? scooterSpecs(product)
      : tiersOf(product).map((t) => ({ label: t.label, text: t.notes.join(" · ") }));

  const words = title.split(" ");
  const delays = wordDelays(words.length);

  return (
    <section id="topo" aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto grid w-full max-w-[80rem] gap-y-8 px-4 pt-6 pb-16 sm:px-6 lg:grid-cols-12 lg:gap-x-10 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="flex flex-col justify-center lg:col-span-5">
          <h1
            id="hero-title"
            aria-label={title}
            className="font-wide text-[clamp(2.05rem,8.4vw,3rem)] leading-[1.04] font-light tracking-[-0.035em] text-balance lg:text-[clamp(2.75rem,4.2vw,4.25rem)]"
          >
            {words.map((word, i) => (
              <Fragment key={i}>
                {i > 0 ? " " : null}
                <span data-hero-word aria-hidden className="inline-block" style={delay(delays[i])}>
                  {word}
                </span>
              </Fragment>
            ))}
          </h1>
          <p data-hero-rise style={delay(140)} className="mt-5 max-w-[34ch] text-[1.0625rem] leading-relaxed text-muted lg:mt-7 lg:text-lg">{text}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-10" data-hero-ctas data-hero-rise style={delay(200)}>
            <a
              href={mode === "scooter" ? "#scooters" : "#perfumes"}
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-ink px-6 text-[0.95rem] font-medium text-paper transition-colors hover:bg-[#33363a]"
            >
              {mode === "scooter" ? "Ver scooters" : "Ver perfumes"}
              <ArrowDownIcon size={18} />
            </a>
            <a
              href={whatsapp}
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-ink px-6 text-[0.95rem] font-medium transition-colors hover:bg-ink hover:text-paper"
            >
              <WhatsAppIcon size={18} />
              Chamar no WhatsApp
            </a>
          </div>
        </div>

        {product ? (
          <figure className="order-first lg:order-none lg:col-span-7" data-hero-stage>
            <div className="grid grid-cols-[54%_1fr] items-center lg:grid-cols-[46%_1fr]">
              <Parallax from={0} to={70} fromTop className="relative z-10">
                <ProductPhoto p={product} preload sizes="(min-width: 1280px) 340px, (min-width: 1024px) 27vw, 54vw" />
              </Parallax>
              {strips.length > 0 ? (
                <FanStrips
                  className="relative z-0 -ml-9 flex flex-col gap-3 lg:-ml-16 lg:gap-5"
                  label={mode === "scooter" ? "Especificações" : "Notas"}
                >
                  {strips.map((s, i) => (
                    <Strip
                      as="li"
                      key={s.label}
                      cut={12}
                      className={`origin-left ${FAN[i] ?? ""}`}
                      faceClassName="py-2 pr-6 pl-12 lg:py-3 lg:pr-9 lg:pl-20"
                      data-hero-strip={i}
                    >
                      <span className="block font-typed text-[0.6875rem] font-bold tracking-[0.16em] text-muted uppercase lg:text-xs">
                        {s.label}
                      </span>
                      <span className="mt-0.5 block font-typed text-[0.8125rem] leading-snug lg:text-[0.95rem]">
                        {s.text}
                      </span>
                    </Strip>
                  ))}
                </FanStrips>
              ) : null}
            </div>
            <figcaption className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 lg:mt-7">
              <span className="block">
                <span className="block font-typed text-xs tracking-[0.12em] text-muted uppercase">
                  {productMeta(product)}
                </span>
                <span className="font-wide mt-1 block text-xl font-normal lg:text-2xl">{displayName(product)}</span>
              </span>
              <span className="block sm:text-right" data-hero-price>
                {product.old_price_cents != null &&
                product.price_cents != null &&
                product.old_price_cents > product.price_cents ? (
                  <OldPrice cents={product.old_price_cents} className="mb-1 block text-sm" />
                ) : null}
                {/* O preço do hero já nasce pronto na primeira pintura: não rola. */}
                <PriceTag cents={product.price_cents} className="block text-[2.75rem] lg:text-[4.25rem]" />
                {installments && installments > 1 && product.price_cents != null ? (
                  <span className="mt-2 block text-sm text-muted">até {installments}x sem juros</span>
                ) : null}
              </span>
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
