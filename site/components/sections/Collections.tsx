import { Reveal } from "@/components/motion/Reveal";
import { ProductPhoto } from "@/components/ui/product-bits";
import { ArrowIcon } from "@/components/ui/icons";
import { formatPrice } from "@/lib/format";
import type { Line, Product } from "@/lib/catalog/types";

const PERFUME_LINES: { line: Line; name: string; size: string }[] = [
  { line: "arabe_100", name: "Perfumes Árabes", size: "100 ml" },
  { line: "arabic_25", name: "Arabic Collection", size: "25 ml" },
  { line: "brand_25", name: "Brand Collection", size: "25 ml" },
];

function fromPrice(ps: Product[]): string | null {
  const prices = ps.map((p) => p.price_cents).filter((c): c is number => c != null);
  return prices.length ? formatPrice(Math.min(...prices)) : null;
}

export function Collections({ products, scooters }: { products: Product[]; scooters: Product[] }) {
  const rows = PERFUME_LINES.map((l) => {
    const ps = products.filter((p) => p.line === l.line);
    const preferred = { arabe_100: "khamrah", arabic_25: "arabic-a020", brand_25: "brand-329" }[l.line as "arabe_100" | "arabic_25" | "brand_25"];
    const representative = ps.find(p => p.id === preferred && p.status === "ativo" && p.image_path)
      ?? ps.find(p => p.status === "ativo" && p.image_path)
      ?? null;
    return { ...l, count: ps.length, from: fromPrice(ps), representative };
  }).filter((r) => r.count > 0);
  const scooterFrom = fromPrice(scooters);

  return (
    <section aria-labelledby="colecoes-title" className="border-t border-line">
      <div className="mx-auto w-full max-w-[100rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2
          id="colecoes-title"
          className="font-wide text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance"
        >
          Explore as coleções.
        </h2>
        <Reveal as="ul" className="collection-grid mt-10 lg:mt-14">
          {rows.map((r) => (
            <li key={r.line} className="collection-tile">
              <a
                href={`#perfumes-${r.line}`}
                className={`group collection-link collection-${r.line}`}
              >
                <div className="collection-photo">
                  {r.representative?.image_path ? <ProductPhoto p={r.representative} sizes="(min-width: 1600px) 490px, (min-width: 768px) 32vw, 42vw" /> : <span className="collection-type-photo font-wide"><span>{r.size.split(" ")[0]}<small>ml</small></span><span className="font-typed">Fotos em preparação</span></span>}
                </div>
                <div className="collection-info">
                  <span className="collection-name font-wide">{r.name}</span>
                  <span className="collection-size">{r.size} · {r.count} {r.count === 1 ? "perfume" : "perfumes"}</span>
                  {r.from ? <span className="collection-from">A partir de <strong>{r.from}</strong></span> : null}
                  <span className="collection-explore">Explorar coleção <ArrowIcon size={22} /></span>
                </div>
              </a>
            </li>
          ))}
          <li className="collection-mobility border-b border-line">
            <a
              href="#scooters"
              className="group grid min-h-11 grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] md:items-center lg:py-7"
            >
              <span className="font-wide text-[clamp(1.35rem,4.2vw,2.25rem)] font-light tracking-[-0.02em]">
                Scooters elétricas <span className="font-typed text-sm tracking-normal text-muted">com banco</span>
              </span>
              <span className="col-start-1 row-start-2 font-typed text-sm text-scooter md:col-start-2 md:row-start-1">
                {scooters.length
                  ? `${scooters.length} ${scooters.length === 1 ? "modelo" : "modelos"}${scooterFrom ? ` · a partir de ${scooterFrom}` : ""}`
                  : "Chegando em breve"}
              </span>
              <ArrowIcon
                size={26}
                className="col-start-2 row-span-2 row-start-1 self-center transition-transform group-hover:translate-x-1 group-hover:text-scooter md:col-start-3 md:row-span-1"
              />
            </a>
          </li>
        </Reveal>
      </div>
    </section>
  );
}
