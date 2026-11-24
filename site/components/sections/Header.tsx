import { SearchIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Brand } from "@/components/ui/Brand";

export function Header({ notice, whatsapp, scootersPage = false, overlay = false }: { notice: string | null; whatsapp: string; scootersPage?: boolean; overlay?: boolean }) {
  const NAV = [
    { href: scootersPage ? "/#perfumes" : "#perfumes", label: "Perfumes" },
    { href: "/scooters", label: "Scooters" },
    { href: scootersPage ? "/#loja" : "#loja", label: "Loja" },
  ];
  return (
    <>
      {notice ? (
        <div className="on-ink bg-ink px-4 py-2 text-center font-typed text-sm text-paper" role="note">
          {notice}
        </div>
      ) : null}
      <header className={`site-header sticky top-0 z-30 border-b ${overlay ? "site-header-campaign border-white/20 bg-[#071B15]/90 text-paper" : "border-line bg-paper"}`}>
        <div className="site-header-inner mx-auto w-full max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <a
            href={scootersPage ? "/" : "#topo"}
            className="font-wide inline-flex min-h-11 items-center text-[0.95rem] font-semibold tracking-[0.14em] whitespace-nowrap sm:text-base"
            aria-label="Royal Imports, início"
          >
            <Brand />
          </a>
          <nav aria-label="Seções" className="site-nav">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    aria-current={scootersPage && n.label === "Scooters" ? "page" : undefined}
                    className="inline-flex min-h-11 items-center px-3 text-[0.95rem] decoration-gold hover:underline"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
          <a href={scootersPage ? "/#buscar-perfumes" : "#buscar-perfumes"} aria-label="Buscar perfumes" className="header-search"><SearchIcon size={20} /><span>Buscar</span></a>
          <a
            href={whatsapp}
            data-wa-section="cabecalho"
            className={`inline-flex min-h-11 items-center gap-2 border px-3 text-sm font-medium transition-colors ${overlay ? "border-[#E7D4B4] text-[#E7D4B4] hover:bg-[#E7D4B4] hover:text-[#082A22]" : "border-ink hover:bg-ink hover:text-paper"}`}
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
