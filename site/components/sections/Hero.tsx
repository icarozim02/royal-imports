import { Fragment, type CSSProperties } from "react";
import { HeroShowcase, type HeroSlide } from "./HeroShowcase";

/** Topo da página. O palco gira os Destaques do painel (HeroShowcase); `whatsapp` é o link geral. */
export function Hero({ mode, slides, title, text, whatsapp }: {
  mode: "perfume" | "scooter"; slides: HeroSlide[]; title: string; text: string; whatsapp: string;
}) {
  const words = title.split(" ");
  return (
    <section id="topo" aria-labelledby="hero-title" className="royal-hero">
      <div className="hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title" aria-label={title} className="font-wide hero-title">
            {words.map((word, i) => <Fragment key={i}>{i > 0 ? " " : null}<span data-hero-word aria-hidden style={{ "--d": `${Math.min(i * 25, 200)}ms` } as CSSProperties}>{word}</span></Fragment>)}
          </h1>
          <p className="hero-description">{text}</p>
        </div>
        <HeroShowcase mode={mode} slides={slides} general={whatsapp} />
      </div>
      <div className="hero-service"><span>Produtos 100% originais</span><span>Loja física em Planaltina-DF</span><span>Envio rápido e rastreado</span></div>
    </section>
  );
}
