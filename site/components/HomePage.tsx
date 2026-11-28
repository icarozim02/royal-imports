import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { PerfumeShowcase } from "@/components/sections/PerfumeShowcase";
import { Store } from "@/components/sections/Store";
import { WhyRoyal } from "@/components/sections/WhyRoyal";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { PublicExperience } from "@/components/PublicExperience";
import { getCatalog } from "@/lib/catalog/source";
import { visibleProducts } from "@/lib/catalog/select";
import { whatsappHref } from "@/lib/whatsapp";


const PERFUME_LINES = new Set(["arabe_100", "arabic_25", "brand_25"]);

/** Home inteira; em /p/<id> a gaveta do perfume abre sozinha (initialProductId). */
export async function HomePage({ initialProductId }: { initialProductId?: string } = {}) {
  const { products, settings } = await getCatalog();
  const visible = visibleProducts(products);
  const perfumes = visible.filter((p) => PERFUME_LINES.has(p.line));
  const general = whatsappHref(null, settings);

  return (
    <>
      <PublicExperience />
      <LocalBusinessJsonLd phone={settings.whatsapp} />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Pular para o conteúdo
      </a>
      <Header notice={settings.notice} whatsapp={general} overlay />
      <main id="conteudo" className="flex-1">
        <Hero
          title={settings.hero_title ?? "Mobilidade e estilo premium."}
          text={settings.hero_text ?? "Perfumes importados e scooters elétricas."}
        />
        <PerfumeShowcase
          products={perfumes}
          settings={settings}
          initialProductId={initialProductId}
        />
        <WhyRoyal />
        <Store settings={settings} whatsapp={general} />
        <Faq faq={settings.faq} />
      </main>
      <Footer whatsappNumber={settings.whatsapp} whatsapp={general} />
    </>
  );
}
