import type { NextConfig } from "next";

// Fotos enviadas pelo painel: só o bucket público "products" do projeto configurado.
const storage = (() => {
  try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""); } catch { return null; }
})();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: storage
    ? { remotePatterns: [{ protocol: "https", hostname: storage.hostname, pathname: "/storage/v1/object/public/products/**" }] }
    : undefined,
  // The CSS loader reused stale output across runs during the V2 redesign.
  experimental: {
    // Foto do painel: o navegador já reduz para ≤1600 px; folga para foto grande sem redução.
    serverActions: { bodySizeLimit: "6mb" },
    turbopackFileSystemCacheForBuild: false,
    turbopackFileSystemCacheForDev: false,
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
