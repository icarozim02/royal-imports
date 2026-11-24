import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Brand } from "@/components/ui/Brand";

function phoneLabel(raw: string): string {
  const d = raw.replace(/\D/g, "").replace(/^55/, "");
  const m = d.match(/^(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : raw;
}

export function Footer({ whatsappNumber, whatsapp }: { whatsappNumber: string; whatsapp: string }) {
  return (
    <footer className="on-ink bg-royal text-paper">
      <div className="mx-auto w-full max-w-[100rem] px-4 pt-14 pb-28 sm:px-6 lg:px-8 lg:pt-20 lg:pb-16">
        <p className="font-wide text-[clamp(1.75rem,7vw,4.5rem)] leading-none font-semibold tracking-[0.06em]">
          <Brand large />
        </p>
        <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-3">
          <div>
            <p className="font-typed text-xs tracking-[0.14em] text-white/70 uppercase">WhatsApp</p>
            <a href={whatsapp} data-wa-section="rodape" className="mt-2 inline-flex min-h-11 items-center gap-2 text-lg hover:underline">
              <WhatsAppIcon size={18} />
              {phoneLabel(whatsappNumber)}
            </a>
          </div>
          <div>
            <p className="font-typed text-xs tracking-[0.14em] text-white/70 uppercase">Instagram</p>
            <a
              href="https://www.instagram.com/royal.perfumes.oficial/"
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-lg hover:underline"
            >
              <InstagramIcon size={18} />
              @royal.perfumes.oficial
            </a>
          </div>
          <div>
            <p className="font-typed text-xs tracking-[0.14em] text-white/70 uppercase">Loja</p>
            <p className="mt-2 flex min-h-11 items-center text-lg">Planaltina-DF</p>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Royal Imports. Royal Perfumes é a nossa linha de perfumes.</p>
          <nav aria-label="Rodapé">
            <ul className="flex gap-1">
              {[
                ["/#perfumes", "Perfumes"],
                ["/#loja", "Loja"],
                ["/scooters", "Scooters"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 min-w-11 items-center px-2 hover:text-paper hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
