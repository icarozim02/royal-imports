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
  experimental: {
    // 3 MB de foto processada + campos do formulário; abaixo do limite padrão de 4,5 MB da Vercel.
    serverActions: { bodySizeLimit: "4mb" },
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
};

export default nextConfig;
