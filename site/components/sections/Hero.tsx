import { CAMPAIGNS } from "@/lib/images/campaigns";
import { getImageProps } from "next/image";
import { ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";

type Action = { href: string; label: string };
type HeroProps = {
  title: string;
  text: string;
  variant?: "home" | "mobility";
  primaryAction?: Action;
};

/** One art-directed campaign, with real HTML controls and responsive pre-encoded AVIF. */
export function Hero({ title, text, variant = "home", primaryAction }: HeroProps) {
  const campaign = CAMPAIGNS[variant];
  const avif = (images: ReadonlyArray<{src: string; width: number}>) => images.map(image => `${image.src} ${image.width}w`).join(", ");
  const desktop = getImageProps({ src: campaign.desktop.webp, alt: "", width: 1672, height: 941, sizes: "100vw" }).props;
  const mobile = getImageProps({ src: campaign.mobile.webp, alt: "", width: 941, height: 1672, sizes: "100vw" }).props;
  const primary = primaryAction ?? { href: "#perfumes", label: "Ver perfumes" };
  const secondary = variant === "home" ? { href: "/scooters", label: "Ver scooters" } : { href: "#pedir-modelo", label: "Pedir um modelo" };

  return <section id="topo" aria-labelledby="hero-title" className="royal-campaign" data-campaign={variant}>
    <picture className="campaign-art" data-campaign-art>
      <source media="(min-width: 768px)" type="image/avif" srcSet={avif(campaign.desktop.avif)} sizes="100vw" width={1672} height={941} />
      <source type="image/avif" srcSet={avif(campaign.mobile.avif)} sizes="100vw" width={941} height={1672} />
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} width={1672} height={941} />
      <img {...mobile} alt={variant === "home" ? "Composição conceitual com scooter vermelha e perfumes em destaque" : "Composição conceitual de mobilidade com scooter vermelha"} fetchPriority="high" loading="eager" decoding="async" />
    </picture>
    <div className="campaign-content">
      <h1 id="hero-title" aria-label={title}>
        {title === "Mobilidade e estilo premium." ? <><span aria-hidden>Mobilidade e</span>{" "}<span aria-hidden>estilo <em>premium.</em></span></> : title === "Mobilidade elétrica." ? <><span aria-hidden>Mobilidade</span>{" "}<span aria-hidden><em>elétrica.</em></span></> : title}
      </h1>
      <p>{text}</p>
      <div className="campaign-actions">
        <a href={primary.href} data-wa-section={primary.href.startsWith("https://wa.me/") ? "mobilidade-hero" : undefined} className="campaign-primary">{primary.href.startsWith("https://wa.me/") ? <WhatsAppIcon size={19} /> : null}{primary.label}{primary.href.startsWith("https://wa.me/") ? null : <ArrowIcon size={20} />}</a>
        <a href={secondary.href} className="campaign-secondary">{secondary.label} <ArrowIcon size={20} /></a>
      </div>
    </div>
    <p className="campaign-disclosure">Cena conceitual · modelos de scooters a confirmar</p>
  </section>;
}
