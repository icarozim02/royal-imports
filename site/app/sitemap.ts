import type { MetadataRoute } from "next";
import { canIndexSite, siteOrigin } from "@/lib/site-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  return origin && canIndexSite() ? [{ url: origin, changeFrequency: "weekly", priority: 1 }] : [];
}
