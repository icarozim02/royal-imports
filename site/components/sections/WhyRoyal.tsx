import { Reveal } from "@/components/motion/Reveal";
import { LockIcon, ParcelIcon, SealIcon, StoreIcon } from "@/components/ui/icons";

const ITEMS = [
  { Icon: SealIcon, text: "Produtos 100% originais" },
  { Icon: LockIcon, text: "Compra segura e privacidade" },
  { Icon: ParcelIcon, text: "Envio rápido e rastreado" },
  { Icon: StoreIcon, text: "Loja física em Planaltina-DF" },
];

export function WhyRoyal() {
  return (
    <section aria-labelledby="porque-title" className="on-ink bg-royal text-paper">
      <div className="mx-auto grid w-full max-w-[100rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <h2
          id="porque-title"
          className="font-wide text-[clamp(2rem,6vw,3.5rem)] leading-[1.02] font-light tracking-[-0.035em] text-balance lg:col-span-5"
        >
          Por que comprar na Royal
        </h2>
        <Reveal as="ul" className="grid border-t border-white/15 sm:grid-cols-2 lg:col-span-7">
          {ITEMS.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-5 border-b border-white/15 py-6 sm:pr-6">
              <Icon size={36} className="shrink-0 text-gold" />
              <span className="text-[1.1875rem] leading-snug lg:text-xl">{text}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
