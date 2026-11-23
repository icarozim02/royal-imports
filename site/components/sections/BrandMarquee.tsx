const BRANDS = ["Lattafa", "Armaf", "French Avenue", "Maison Alhambra", "Al Wataniah"];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-10 pr-10 lg:gap-16 lg:pr-16"
      aria-hidden={hidden || undefined}
      data-marquee-row
    >
      {BRANDS.map((b) => (
        <li key={b} className="flex items-center gap-10 whitespace-nowrap lg:gap-16">
          <span className="font-wide text-[clamp(1.25rem,3.4vw,2rem)] font-light tracking-[-0.01em]">{b}</span>
          <span className="block size-1.5 rotate-45 bg-gold" aria-hidden />
        </li>
      ))}
    </ul>
  );
}

export function BrandMarquee() {
  return (
    <section aria-label="Marcas árabes na loja" className="overflow-hidden border-y border-line bg-strip py-6 lg:py-8" data-marquee>
      <div className="flex w-max" data-marquee-track>
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
