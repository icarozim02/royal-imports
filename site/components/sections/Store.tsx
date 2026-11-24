import { ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";
import type { Settings } from "@/lib/catalog/types";
import { Brand } from "@/components/ui/Brand";

export function Store({ settings, whatsapp }: { settings: Settings; whatsapp: string }) {
  const { address, hours } = settings;
  const q = address ? encodeURIComponent(address) : null;

  return (
    <section id="loja" aria-labelledby="loja-title" className="border-t border-line">
      <div className="mx-auto grid w-full max-w-[100rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className={address ? "lg:col-span-5" : "lg:col-span-8"}>
          <div className="store-brand" aria-label="Royal Imports"><Brand /></div>
          <h2
            id="loja-title"
            className="font-wide text-[clamp(2rem,6vw,3.5rem)] leading-[1.02] font-light tracking-[-0.035em] text-balance"
          >
            {address ? "Vem conhecer a loja" : "Loja física em Planaltina-DF"}
          </h2>
          {address ? (
            <address className="mt-6 text-lg leading-relaxed not-italic">{address}</address>
          ) : (
            <p className="mt-5 max-w-[44ch] text-[1.0625rem] leading-relaxed text-muted">
              Quer experimentar antes de levar? Pergunta no WhatsApp que o Deyvid te passa o caminho.
            </p>
          )}
          {hours ? (
            <p className="mt-3 font-typed text-[0.95rem]">
              <span className="text-muted">horário: </span>
              {hours}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {q ? (
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-ink px-6 font-medium text-paper hover:bg-[#33363a]"
              >
                Como chegar
                <ArrowIcon size={18} />
              </a>
            ) : null}
            <a
              href={whatsapp}
              data-wa-section="loja"
              className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 font-medium ${
                q ? "border border-ink hover:bg-ink hover:text-paper" : "bg-ink text-paper hover:bg-[#33363a]"
              }`}
            >
              <WhatsAppIcon size={18} />
              {q ? "Chamar no WhatsApp" : "Pergunte como chegar"}
            </a>
          </div>
        </div>
        {q ? (
          <div className="lg:col-span-7">
            <iframe
              title={`Mapa: ${address}`}
              src={`https://www.google.com/maps?q=${q}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full border border-line grayscale-[0.4]"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
