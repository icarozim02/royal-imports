import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { Collections } from "@/components/sections/Collections";
import { Faq } from "@/components/sections/Faq";
import { FeaturedPerfume } from "@/components/sections/FeaturedPerfume";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { PerfumeShowcase } from "@/components/sections/PerfumeShowcase";
import { Scooters } from "@/components/sections/Scooters";
import { Store } from "@/components/sections/Store";
import { WhatsAppFab } from "@/components/sections/WhatsAppFab";
import { WhyRoyal } from "@/components/sections/WhyRoyal";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { getCatalog } from "@/lib/catalog/source";
import { heroMode, visibleProducts } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";
import { installmentsFor, whatsappHref } from "@/lib/whatsapp";

const PERFUME_LINES = new Set(["arabe_100", "arabic_25", "brand_25"]);

/** Home inteira; em /p/<id> a gaveta do perfume abre sozinha (initialProductId). */
export async function HomePage({ initialProductId }: { initialProductId?: string } = {}) {
  const { products, settings } = await getCatalog();
  const visible = visibleProducts(products);
  const perfumes = visible.filter((p) => PERFUME_LINES.has(p.line));
  const scooters = visible.filter((p) => p.line === "scooter" && p.status === "ativo");
  const mode = heroMode(visible);

  // Topo: gira os Destaques do painel (até 8, na ordem do ranking). Sem destaque marcado,
  // o primeiro perfume à venda com foto; com scooter à venda, as scooters.
  const marked = perfumes.filter((p) => p.featured && p.status === "ativo" && p.image_path).slice(0, 8);
  const heroPerfumes = marked.length ? marked : perfumes.filter((p) => p.status === "ativo" && p.image_path).slice(0, 1);
  const heroProducts = mode === "scooter" ? scooters.slice(0, 8) : heroPerfumes;
  const heroIds = new Set(heroProducts.map((p) => p.id));

  // O destaque "nota por nota" nunca repete o produto do hero: outro destaque marcado,
  // senão o primeiro árabe 100 ml com foto e as três camadas de notas; senão some.
  const fullNotes = (p: Product) => p.notes_top.length > 0 && p.notes_heart.length > 0 && p.notes_base.length > 0;
  const notHero = (p: Product) => p.status === "ativo" && !heroIds.has(p.id);
  const featured: Product | null =
    perfumes.find((p) => p.line === "arabe_100" && notHero(p) && p.image_path && fullNotes(p)) ??
    null;
  const general = whatsappHref(null, settings);

  return (
    <>
      <LocalBusinessJsonLd phone={settings.whatsapp} />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Pular para o conteúdo
      </a>
      <Header notice={settings.notice} whatsapp={general} />
      <main id="conteudo" className="flex-1">
        <Hero
          mode={mode}
          title={
            settings.hero_title ??
            (mode === "scooter"
              ? "Scooter elétrica com banco, aqui em Planaltina."
              : "Perfumes árabes em Planaltina.")
          }
          text={
            settings.hero_text ??
            "Loja física em Planaltina-DF e envio rastreado para outras cidades. Escolheu? É só chamar no WhatsApp."
          }
          slides={heroProducts.map((p) => ({ product: p, installments: installmentsFor(p, settings), whatsapp: whatsappHref(p, settings) }))}
          whatsapp={general}
        />
        <Collections products={perfumes} scooters={scooters} />
        <BrandMarquee />
        <PerfumeShowcase
          products={perfumes}
          settings={settings}
          initialProductId={initialProductId}
          highlightExclude={[...heroIds, featured?.id].filter((id): id is string => id != null)}
        />
        {featured ? (
          <FeaturedPerfume
            product={featured}
            installments={installmentsFor(featured, settings)}
            href={whatsappHref(featured, settings)}
          />
        ) : null}
        <Scooters scooters={scooters} settings={settings} />
        <WhyRoyal />
        <Store settings={settings} whatsapp={general} />
        <Faq faq={settings.faq} />
      </main>
      <Footer whatsappNumber={settings.whatsapp} whatsapp={general} />
      <WhatsAppFab href={general} />
    </>
  );
}
