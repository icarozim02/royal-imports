import { SearchIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Brand } from "@/components/ui/Brand";

const NAV = [
  { href: "#perfumes", label: "Perfumes" },
  { href: "#scooters", label: "Scooters" },
  { href: "#loja", label: "Loja" },
];

export function Header({ notice, whatsapp }: { notice: string | null; whatsapp: string }) {
  return (
    <>
      {notice ? (
        <div className="on-ink bg-ink px-4 py-2 text-center font-typed text-sm text-paper" role="note">
          {notice}
        </div>
      ) : null}
      <header className="sticky top-0 z-30 border-b border-line bg-paper">
        <div className="mx-auto flex h-16 w-full max-w-[100rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#topo"
            className="font-wide inline-flex min-h-11 items-center text-[0.95rem] font-semibold tracking-[0.14em] whitespace-nowrap sm:text-base"
            aria-label="Royal Imports, início"
          >
            <Brand />
          </a>
          <nav aria-label="Seções" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="inline-flex min-h-11 items-center px-3 text-[0.95rem] decoration-gold hover:underline"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
          <a href="#buscar-perfumes" aria-label="Buscar perfumes" className="header-search"><SearchIcon size={20} /><span>Buscar</span></a>
          <a
            href={whatsapp}
            data-wa-section="cabecalho"
            className="inline-flex min-h-11 items-center gap-2 border border-ink px-4 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            <WhatsAppIcon size={18} />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Falar no WhatsApp</span>
          </a>
          </div>
        </div>
      </header>
    </>
  );
}
