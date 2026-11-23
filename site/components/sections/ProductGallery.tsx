"use client";

import { useState } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { ProductPhoto } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import type { Product } from "@/lib/catalog/types";
import gallerySources from "@/data/product-galleries.json";
import { canEnlargePhoto } from "@/lib/images/presentation";

const galleries: Record<string, { src: string; label: string }[]> = gallerySources;

export function ProductGallery({ product }: { product: Product }) {
  const [zoom, setZoom] = useState(false);
  const [index, setIndex] = useState(0);
  if (!product.image_path) return null;
  const photos = [{ src: product.image_path, label: "Frasco" }, ...(galleries[product.id] ?? [])];
  const selected = photos[index];
  const canZoom = canEnlargePhoto(selected.src);
  const go = (next: number) => { setIndex(next); setZoom(false); };
  const image = <ProductPhoto p={{ ...product, image_path: selected.src }} alt={`${displayName(product)} · ${selected.label}`} sizes="(min-width: 768px) 380px, 85vw" />;
  return <figure className="product-gallery" aria-label={`Fotos de ${displayName(product)}`}>
    {photos.length > 1 ? <figcaption className="gallery-navigation">
      <button type="button" className="rail-control" disabled={index === 0} aria-label="Foto anterior" aria-controls={`gallery-${product.id}`} onClick={() => go(index - 1)}><ArrowIcon className="rotate-180" /></button>
      <p aria-live="polite">Foto {index + 1} de {photos.length}<span className="block text-xs text-muted">{selected.label}</span></p>
      <button type="button" className="rail-control" disabled={index === photos.length - 1} aria-label="Próxima foto" aria-controls={`gallery-${product.id}`} onClick={() => go(index + 1)}><ArrowIcon /></button>
    </figcaption> : null}
    <div key={selected.src} id={`gallery-${product.id}`} className="gallery-frame">
      {canZoom ? <button type="button" aria-label={zoom ? "Reduzir foto" : "Ampliar foto"} aria-pressed={zoom} onClick={() => setZoom(v => !v)} className="gallery-zoom" data-zoom={zoom}>
        {image}<span>{zoom ? "− Reduzir" : "+ Ampliar"}</span>
      </button> : image}
    </div>
  </figure>;
}
