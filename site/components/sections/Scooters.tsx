import { WhatsAppIcon } from "@/components/ui/icons";
import Image from "next/image";
import { PriceTag, ProductPhoto } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product, Settings } from "@/lib/catalog/types";
import { installmentsFor, whatsappHref } from "@/lib/whatsapp";

function specs(p: Product) {
  const s = p.specs ?? {};
  return [
    s.speed_kmh != null ? { label: "Velocidade", value: String(s.speed_kmh), unit: "km/h" } : null,
    s.range_km != null ? { label: "Autonomia", value: String(s.range_km), unit: "km" } : null,
    s.power_w != null ? { label: "Potência", value: String(s.power_w), unit: "W" } : null,
  ].filter((x): x is { label: string; value: string; unit: string } => x != null);
}

/** Regras do Contran, válidas para qualquer marca. Não são promessa de modelo da loja. */
const LINES = [
  {
    name: "Autopropelido",
    title: "Sem CNH e sem placa",
    speed: 32,
    text: "Até 32 km/h e 1.000 W. Pela Resolução 996/2023 do Contran, dispensa habilitação e emplacamento.",
  },
  {
    name: "Ciclomotor",
    title: "Com habilitação e placa",
    speed: 50,
    text: "Até 50 km/h. Exige ACC ou CNH categoria A, registro e placa, como uma moto pequena.",
  },
] as const;

export function Scooters({ scooters, settings, showConcept = true }: { scooters: Product[]; settings: Settings; showConcept?: boolean }) {
  const inquiry = new URL(whatsappHref(null, settings));
  inquiry.searchParams.set("text", "Olá! Vi as scooters no site da Royal Imports. Quero ser avisado quando os modelos chegarem.");
  return (
    <section id="scooters" aria-labelledby="scooters-title" className="border-t-2 border-scooter">
      <div className="mx-auto w-full max-w-[100rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2
          id="scooters-title"
          className="font-wide text-[clamp(2.25rem,7vw,4rem)] leading-none font-light tracking-[-0.035em]"
        >
          Scooters elétricas
        </h2>

        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:mt-12" data-scooter-lines>
          {LINES.map((l) => (
            <div key={l.name} className="border-t-2 border-ink bg-strip p-5 sm:p-6">
              <p className="font-typed text-xs tracking-[0.12em] text-muted uppercase">{l.name}</p>
              <p className="font-wide mt-2 text-[1.625rem] leading-tight font-medium tracking-[-0.02em]">{l.title}</p>
              <p className="mt-2 font-wide text-[2.5rem] leading-none font-semibold tabular-nums">
                {l.speed}<span className="ml-1 text-base font-normal">km/h</span>
              </p>
              <p className="mt-3 max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted">{l.text}</p>
            </div>
          ))}
        </div>

        {scooters.length === 0 ? (
          <div className={showConcept ? "scooter-editorial mt-8 lg:mt-12" : "mt-8 max-w-3xl"}>
            {showConcept ? <figure className="scooter-concept"><Image src="/brand/scooter-cidade-conceito-v1.webp" alt="Ilustração de scooter vermelha com banco em pátio urbano claro" width={1200} height={800} sizes="(min-width: 1600px) 900px, (min-width: 1024px) 57vw, 100vw" /><figcaption>Imagem conceitual gerada por IA. Modelos a confirmar.</figcaption></figure> : null}
            <div className="scooter-editorial-copy">
              <p className="font-wide text-[clamp(1.5rem,4vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.03em] text-scooter">
                Chegando em breve
              </p>
              <p className="mt-4 max-w-[44ch] text-[1.0625rem] leading-relaxed text-muted">
                Scooter elétrica com banco, pra rodar pela cidade. Os modelos e preços ainda estão sendo definidos. Chama no WhatsApp e a gente te avisa quando chegarem.
              </p>
              <div className="mt-7">
              <a
                href={inquiry.toString()}
                data-wa-section="scooters"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-scooter px-7 font-medium text-paper transition-colors hover:bg-[#9f1f26] sm:w-auto"
              >
                <WhatsAppIcon size={18} />
                Quero ser avisado
              </a>
              </div>
            </div>
          </div>
        ) : (
          <ul className="mt-10 grid gap-x-7 gap-y-14 md:grid-cols-2 lg:mt-14">
            {scooters.map((p) => {
              const sp = specs(p);
              const cnh = p.specs?.needs_cnh;
              const inst = installmentsFor(p, settings);
              return (
                <li key={p.id} className="flex flex-col" data-scooter-card>
                  <ProductPhoto p={p} sizes="(min-width: 768px) 46vw, 92vw" />
                  <h3 className="font-wide mt-6 text-2xl font-normal">{displayName(p)}</h3>
                  {sp.length ? (
                    <dl className="mt-5 grid grid-cols-3 border-y border-line">
                      {sp.map((s) => (
                        <div key={s.label} className="py-4 pr-2">
                          <dt className="font-typed text-xs tracking-[0.1em] text-muted uppercase">{s.label}</dt>
                          <dd className="font-wide mt-1 text-[clamp(1.75rem,4vw,2.5rem)] leading-none font-semibold tabular-nums">
                            {s.value}
                            <span className="ml-1 text-sm font-normal">{s.unit}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {cnh != null ? (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Documentação">
                      {(cnh ? ["Exige habilitação", "Exige placa"] : ["Sem CNH", "Sem placa"]).map((t) => (
                        <li key={t} className="border border-scooter px-2.5 py-1 font-typed text-sm">{t}</li>
                      ))}
                    </ul>
                  ) : null}
                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <PriceTag cents={p.price_cents} rollKey={`scooter-${p.id}`} className="block text-[2.25rem]" />
                      {inst > 1 && p.price_cents != null ? (
                        <p className="mt-1 text-sm text-muted">até {inst}x sem juros</p>
                      ) : null}
                    </div>
                    <a
                      href={whatsappHref(p, settings)}
                      data-wa-section="scooters"
                      data-wa-product={p.id}
                      className="inline-flex min-h-12 items-center gap-2 bg-scooter px-6 font-medium text-paper hover:bg-[#9f1f26]"
                    >
                      <WhatsAppIcon size={18} />
                      Quero esta
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
