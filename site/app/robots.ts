import type { MetadataRoute } from "next";
import { canIndexSite, siteOrigin } from "@/lib/site-origin";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  if (!origin || !canIndexSite()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, sitemap: `${origin}/sitemap.xml` };
}
