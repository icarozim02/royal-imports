import Image from "next/image";
import { ProductPhoto } from "@/components/ui/product-bits";
import type { Metadata } from "next";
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
 const featured = scooters.find(p => p.image_path);
 const href = whatsappHref(null,settings);
 return <>
  <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:z-50 focus:bg-paper focus:p-4">Pular para o conteúdo</a>
  <Header notice={settings.notice} whatsapp={href} scootersPage />
  <main id="conteudo" className="mobility-page flex-1">
   <div className="mobility-intro">
    <div><a href="/">Royal Imports / Início</a><h1>Um novo jeito<br /> de ir e vir.</h1><p>Mobilidade elétrica na Royal Imports. Veja as novidades e converse com a gente sobre os modelos.</p><a className="mobility-model-link" href="#scooters">{scooters.length ? "Ver modelos" : "Consultar disponibilidade"} ↓</a></div>
    <figure className="scooter-concept mobility-hero-photo">{featured ? <ProductPhoto p={featured} preload sizes="(min-width: 1024px) 54vw, 100vw" /> : <><Image src="/brand/scooter-cidade-conceito-v1.webp" alt="Scooter vermelha em pátio urbano: imagem conceitual" width={1200} height={800} sizes="(min-width: 1024px) 54vw, 100vw" preload /><figcaption>Imagem conceitual gerada por IA. Modelos a confirmar.</figcaption></>}</figure>
   </div>
   <Scooters scooters={scooters} settings={settings} showConcept={false} />
   <div className="mobility-return"><a href="/#perfumes">Conheça também nossos perfumes →</a></div>
  </main>
  <Footer whatsappNumber={settings.whatsapp} whatsapp={href} />
 </>;
}
