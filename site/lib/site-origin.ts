export function siteOrigin(value = process.env.SITE_URL): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) return null;
    return url.origin;
  } catch { return null; }
}

export function canIndexSite(): boolean {
  return siteOrigin() != null && process.env.SITE_INDEXABLE === "true" && !["preview", "development"].includes(process.env.VERCEL_ENV ?? "");
}
