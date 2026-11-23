import { Reveal } from "@/components/motion/Reveal";
import type { Settings } from "@/lib/catalog/types";

export function Faq({ faq }: { faq: Settings["faq"] }) {
  if (!faq.length) return null;
  return (
    <section aria-labelledby="faq-title" className="border-t border-line">
      <div className="mx-auto grid w-full max-w-[100rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <h2
          id="faq-title"
          className="font-wide text-[clamp(2rem,6vw,3.5rem)] leading-[1.02] font-light tracking-[-0.035em] lg:col-span-5"
        >
          Perguntas frequentes
        </h2>
        <Reveal className="border-t border-ink lg:col-span-7">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  className="relative block size-3.5 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-ink after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-ink group-open:after:hidden"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[65ch] pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
