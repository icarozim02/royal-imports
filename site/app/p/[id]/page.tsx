import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { findShareable, productSharePath, shareDescription, shareTitle } from "@/lib/catalog/share";
import { getCatalog } from "@/lib/catalog/source";

// Link próprio do perfume: mesma página da home, com título/descrição/imagem do frasco
// para a prévia do WhatsApp. No navegador o endereço vira /#produto-<id> e a gaveta abre.
// Id desconhecido, oculto ou de scooter mostra a home normal (link velho não vira 404).
export async function generateMetadata({ params }: PageProps<"/p/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = findShareable((await getCatalog()).products, id);
  if (!product) return {};
  const title = shareTitle(product);
  const description = shareDescription(product);
  return {
    title,
    description,
    openGraph: { type: "website", locale: "pt_BR", siteName: "Royal Imports", title, description, url: productSharePath(product.id) },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProductPage({ params }: PageProps<"/p/[id]">) {
  const { id } = await params;
  return <HomePage initialProductId={id} />;
}
