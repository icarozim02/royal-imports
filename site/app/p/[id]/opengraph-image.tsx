import { displayName } from "@/lib/catalog/select";
import { findShareable, shareSubtitle } from "@/lib/catalog/share";
import { getCatalog } from "@/lib/catalog/source";
import { OG_SIZE, shareCard } from "@/lib/og-card";

export const alt = "Frasco do perfume na Royal Imports, Planaltina-DF";
export const size = OG_SIZE;
export const contentType = "image/png";

const FOOTER = "Loja em Planaltina-DF · compra pelo WhatsApp";

export default async function ProductOgImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getCatalog()
    .then(({ products }) => findShareable(products, id))
    .catch(() => null);
  if (!product) {
    return shareCard({ headline: ["Perfume árabe original.", "O melhor preço da região."], footer: FOOTER, imagePath: null });
  }
  return shareCard({ headline: [displayName(product)], subline: shareSubtitle(product), footer: FOOTER, imagePath: product.image_path });
}
