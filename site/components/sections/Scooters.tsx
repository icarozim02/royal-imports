import Image from "next/image";
import { ArrowIcon, SearchIcon, WhatsAppIcon } from "@/components/ui/icons";
import { PriceTag, ProductPhoto } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product, Settings } from "@/lib/catalog/types";
import { mobilitySearchHref, whatsappHref } from "@/lib/whatsapp";

const TYPES = [
  { number: "01", name: "Scooters com banco", description: "Conforto e praticidade nos trajetos da cidade.", icon: "scooter" },
  { number: "02", name: "Autopropelidos", description: "Opções compactas. A classificação depende da ficha de cada veículo.", icon: "bolt" },
  { number: "03", name: "Ciclomotores", description: "Outra categoria de mobilidade, com regras próprias de circulação.", icon: "road" },
] as const;

function TypeIcon({ kind }: { kind: (typeof TYPES)[number]["icon"] }) {
  return <svg viewBox="0 0 48 48" width="37" height="37" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "scooter" ? <><circle cx="11" cy="36" r="5" /><circle cx="37" cy="36" r="5" /><path d="M11 31h19l5-14h6M18 31l6-11h12M22 20h12M8 18h8l6 5" /></> : null}
    {kind === "bolt" ? <path d="M27 5 11 27h12l-3 16 17-24H25l2-14Z" /> : null}
    {kind === "road" ? <><path d="M17 4 8 44M31 4l9 40M24 6v6m0 8v7m0 8v7" /></> : null}
  </svg>;
}

function specs(p: Product) {
  const s = p.specs ?? {};
  return [
    s.range_km != null ? { label: "Autonomia informada", value: `${s.range_km} km` } : null,
    s.power_w != null ? { label: "Potência", value: `${s.power_w} W` } : null,
    s.speed_kmh != null ? { label: "Velocidade informada", value: `${s.speed_kmh} km/h` } : null,
  ].filter((x): x is { label: string; value: string } => x != null);
}

export function Scooters({ scooters, settings, showConcept = true }: { scooters: Product[]; settings: Settings; showConcept?: boolean }) {
  const searchHref = mobilitySearchHref(settings);
  return <>
    <section className="mobility-intro" aria-labelledby="mobility-intro-title">
      <div className="mobility-shell mobility-intro-grid">
        <div><p className="mobility-eyebrow">ROYAL IMPORTS · MOBILIDADE</p><h2 id="mobility-intro-title">O próximo caminho começa com a escolha certa.</h2></div>
        <p>Você escolhe o tipo ou nos mostra um modelo que encontrou. A Royal verifica as opções, as condições e a entrega antes de apresentar uma proposta.</p>
      </div>
    </section>

    <section className="mobility-types mobility-shell" aria-labelledby="mobility-types-title" data-mobility-categories>
      <div className="mobility-heading-row"><div><p className="mobility-eyebrow">EXPLORE AS POSSIBILIDADES</p><h2 id="mobility-types-title">Qual combina com sua rotina?</h2></div><p>Estas categorias ajudam na pesquisa. O enquadramento e a disponibilidade são confirmados para cada modelo.</p></div>
      <div className="mobility-type-grid">{TYPES.map(type => <article key={type.name} className="mobility-type-card"><span className="mobility-type-number">{type.number}</span><span className="mobility-type-symbol"><TypeIcon kind={type.icon} /></span><h3>{type.name}</h3><p>{type.description}</p><a href={mobilitySearchHref(settings, type.name)} data-wa-section="busca-categoria" aria-label={`Buscar opções de ${type.name} pelo WhatsApp`}>Buscar opções <ArrowIcon size={18} /></a></article>)}</div>
    </section>

    <section id="scooters" aria-labelledby="scooters-title" className="mobility-catalog"><div className="mobility-shell">
      <div className="mobility-heading-row"><div><p className="mobility-eyebrow">VITRINE ROYAL</p><h2 id="scooters-title">{scooters.length ? "Modelos para consultar." : "Modelos em curadoria."}</h2></div><p>{scooters.length ? "Confira os veículos cadastrados e converse com a Royal para confirmar as condições atuais." : "Estamos selecionando os primeiros veículos. Enquanto isso, você já pode pedir a busca de um modelo específico."}</p></div>
      {scooters.length === 0 ? <div className="mobility-empty">
        {showConcept ? <figure className="mobility-empty-art"><Image src="/brand/scooter-cidade-conceito-v1.webp" alt="Ilustração conceitual de scooter vermelha com banco" width={1200} height={800} sizes="(min-width: 900px) 55vw, 100vw" /><figcaption>Imagem conceitual · nenhum modelo ou estoque representado</figcaption></figure> : <div className="mobility-empty-monogram" aria-hidden="true">R<span>·</span></div>}
        <div className="mobility-empty-copy"><span className="mobility-status">CATÁLOGO EM PREPARAÇÃO</span><h3>Chegando em breve.<br />Sua busca já pode começar.</h3><p>Ainda não há modelos ou preços confirmados para publicar. Envie o nome ou link do veículo que você procura; verificamos as possibilidades antes de oferecer.</p><a href={searchHref} data-wa-section="busca-modelo" className="mobility-button mobility-button-dark"><SearchIcon size={19} /> Pedir busca de modelo <ArrowIcon size={19} /></a></div>
      </div> : <ul className="mobility-product-grid">{scooters.map(p => <li key={p.id} className="mobility-product" data-scooter-card>
        <div className="mobility-product-image"><ProductPhoto p={p} sizes="(min-width: 900px) 44vw, 100vw" /></div>
        <div className="mobility-product-body"><div className="mobility-product-topline"><span>{p.brand || "Mobilidade elétrica"}</span><span>{p.status === "esgotado" ? "Indisponível" : "Sob consulta"}</span></div><h3>{displayName(p)}</h3>
          {specs(p).length ? <dl className="mobility-specs">{specs(p).map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl> : <p className="mobility-specs-pending">Ficha técnica a confirmar com o fornecedor.</p>}
          <div className="mobility-product-bottom"><div><small>{p.price_cents == null ? "VALOR SOB CONSULTA" : "PREÇO CADASTRADO"}</small><PriceTag cents={p.price_cents} className="mobility-price" /></div><a href={whatsappHref(p, settings)} data-wa-section="scooters" data-wa-product={p.id} className="mobility-button mobility-button-dark"><WhatsAppIcon size={18} /> Consultar modelo</a></div>
          <p className="mobility-product-note">Disponibilidade, prazo, valor final e documentação são confirmados no atendimento.</p>
        </div>
      </li>)}</ul>}
    </div></section>

    <section id="pedir-modelo" className="mobility-search" aria-labelledby="mobility-search-title"><div className="mobility-shell mobility-search-grid"><div><p className="mobility-eyebrow">ENCONTROU EM OUTRO LUGAR?</p><h2 id="mobility-search-title">Conte qual modelo você quer encontrar.</h2></div><div><p>Pode ser o nome, uma foto ou o link. Fale com a Royal pelo WhatsApp e conte também sua cidade. Vamos verificar fornecedor, configuração e condições antes de responder.</p><a href={searchHref} data-wa-section="busca-modelo" className="mobility-button mobility-button-gold"><WhatsAppIcon size={19} /> Pedir busca de modelo <ArrowIcon size={19} /></a></div></div></section>

    <section className="mobility-process mobility-shell" aria-labelledby="mobility-process-title" data-mobility-process><p className="mobility-eyebrow">COMO FUNCIONA</p><h2 id="mobility-process-title">Da referência à proposta.</h2><ol><li><span>01</span><h3>Você mostra o modelo</h3><p>Envie nome, foto ou link e diga onde gostaria de receber.</p></li><li><span>02</span><h3>A Royal pesquisa</h3><p>Verificamos fornecedor, versão, ficha, documentação e possibilidade de entrega.</p></li><li><span>03</span><h3>Valor final e prazo</h3><p>Com os dados confirmados, apresentamos as condições para sua decisão.</p></li></ol></section>

    <section className="mobility-faq" aria-labelledby="mobility-faq-title"><div className="mobility-shell mobility-faq-grid"><div><p className="mobility-eyebrow">ANTES DE DECIDIR</p><h2 id="mobility-faq-title">Dúvidas comuns.</h2></div><div><details><summary>Posso pedir um modelo que não aparece aqui?</summary><p>Sim. Envie o nome, uma foto ou um link. A Royal verifica se consegue encontrar esse veículo e informa as condições confirmadas.</p></details><details><summary>Quando recebo o preço e o prazo?</summary><p>Depois de conferir modelo, versão, fornecedor e cidade de entrega. O valor exibido em outra loja não é uma oferta da Royal.</p></details><details><summary>Preciso de habilitação ou placa?</summary><p>Depende do enquadramento do veículo e das regras vigentes. Confirme a ficha e a documentação do modelo antes de comprar e circular.</p></details></div></div></section>
  </>;
}
