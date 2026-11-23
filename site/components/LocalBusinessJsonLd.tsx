import { headers } from "next/headers";
import { siteOrigin } from "@/lib/site-origin";

export async function LocalBusinessJsonLd({ phone }: { phone: string }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const origin = siteOrigin();
  const data = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Royal Imports",
    ...(origin ? { url: origin } : {}),
    telephone: `+${phone.replace(/\D/g, "")}`,
    address: { "@type": "PostalAddress", addressLocality: "Planaltina", addressRegion: "DF", addressCountry: "BR" },
    sameAs: ["https://www.instagram.com/royal.perfumes.oficial/"],
  };
  // A full street address/hours remain pending; do not claim rich-result eligibility.
  return <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
