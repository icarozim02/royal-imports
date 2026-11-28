// Literal asset paths are also consumed by the publication asset-pruning check.
export const CAMPAIGNS = {
  home: {
    desktop: { webp: "/brand/hero-royal-desktop-v1.webp", avif: [
      { src: "/brand/hero-royal-desktop-v1-960.avif", width: 960 },
      { src: "/brand/hero-royal-desktop-v1-1280.avif", width: 1280 },
      { src: "/brand/hero-royal-desktop-v1-1672.avif", width: 1672 },
    ] },
    mobile: { webp: "/brand/hero-royal-mobile-v1.webp", avif: [
      { src: "/brand/hero-royal-mobile-v1-480.avif", width: 480 },
      { src: "/brand/hero-royal-mobile-v1-750.avif", width: 750 },
      { src: "/brand/hero-royal-mobile-v1-941.avif", width: 941 },
    ] },
  },
  mobility: {
    desktop: { webp: "/brand/hero-mobilidade-desktop-v1.webp", avif: [
      { src: "/brand/hero-mobilidade-desktop-v1-960.avif", width: 960 },
      { src: "/brand/hero-mobilidade-desktop-v1-1280.avif", width: 1280 },
      { src: "/brand/hero-mobilidade-desktop-v1-1672.avif", width: 1672 },
    ] },
    mobile: { webp: "/brand/hero-mobilidade-mobile-v1.webp", avif: [
      { src: "/brand/hero-mobilidade-mobile-v1-480.avif", width: 480 },
      { src: "/brand/hero-mobilidade-mobile-v1-750.avif", width: 750 },
      { src: "/brand/hero-mobilidade-mobile-v1-941.avif", width: 941 },
    ] },
  },
} as const;
