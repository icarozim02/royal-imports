import { getImageProps } from "next/image";
import { ArrowIcon } from "@/components/ui/icons";

/** Brand campaign: one image with live HTML navigation, never a flattened interface. */
export function Hero({ title, text }: { title: string; text: string }) {
 const desktop = getImageProps({src:"/brand/hero-royal-desktop-v1.webp",alt:"",width:1672,height:941,sizes:"100vw",quality:85}).props;
 const mobile = getImageProps({src:"/brand/hero-royal-mobile-v1.webp",alt:"",width:941,height:1672,sizes:"100vw",quality:85}).props;
 return <section id="topo" aria-labelledby="hero-title" className="royal-campaign">
  <picture className="campaign-art" data-campaign-art>
   <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} width={1672} height={941} />
   {/* eslint-disable-next-line @next/next/no-img-element -- art direction via getImageProps; only the selected source is fetched. */}
   <img {...mobile} alt="Composição conceitual com scooter vermelha e perfumes em destaque" fetchPriority="high" loading="eager" decoding="async" />
  </picture>
  <div className="campaign-content">
   <h1 id="hero-title" aria-label={title}>{title === "Mobilidade e estilo premium." ? <><span aria-hidden>Mobilidade e</span>{" "}<span aria-hidden>estilo <em>premium.</em></span></> : title}</h1>
   <p>{text}</p>
   <div className="campaign-actions">
    <a href="#perfumes" className="campaign-primary">Ver perfumes <ArrowIcon size={20} /></a>
    <a href="/scooters" className="campaign-secondary">Ver scooters <ArrowIcon size={20} /></a>
   </div>
  </div>
  <p className="campaign-disclosure">Cena conceitual · modelos de scooters a confirmar</p>
 </section>;
}
