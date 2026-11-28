import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { PublicExperience } from "@/components/PublicExperience";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Scooters } from "@/components/sections/Scooters";
import { getCatalog } from "@/lib/catalog/source";
import { whatsappHref } from "@/lib/whatsapp";
import { siteOrigin } from "@/lib/site-origin";

export const metadata: Metadata = {
 title: "Scooters elétricas | Royal Imports",
 description: "Acompanhe as novidades em mobilidade elétrica da Royal Imports. Consulte modelos e disponibilidade pelo WhatsApp.",
 ...(siteOrigin() ? { alternates: { canonical: `${siteOrigin()}/scooters` } } : {}),
};
export default async function ScootersPage() {
 const {products,settings} = await getCatalog();
 const scooters = products.filter(p=>p.line === "scooter" && p.status === "ativo").sort((a,b)=>a.sort-b.sort);
 const href = whatsappHref(null,settings);
 return <>
  <PublicExperience />
  <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:z-50 focus:bg-paper focus:p-4">Pular para o conteúdo</a>
  <Header notice={settings.notice} whatsapp={href} scootersPage overlay />
  <main id="conteudo" className="mobility-page flex-1">
   <Hero variant="mobility" title="Mobilidade elétrica." text="Encontre o modelo certo para sua rotina. A Royal pesquisa opções e confirma as condições com você." primaryAction={{ href: "#scooters", label: "Explorar modelos" }} />
   <Scooters scooters={scooters} settings={settings} />
   <div className="mobility-return"><Link href="/#perfumes">Conheça também nossos perfumes →</Link></div>
  </main>
  <Footer whatsappNumber={settings.whatsapp} whatsapp={href} />
 </>;
}
