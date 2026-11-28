"use client";

import { useState } from "react";

export function StoreMap({ address }: { address: string }) {
  const [loaded, setLoaded] = useState(false);
  return loaded ? (
    <iframe
      title={`Mapa: ${address}`}
      src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer"
      className="aspect-[4/3] w-full border border-line grayscale-[0.4]"
    />
  ) : (
    <div className="flex aspect-[4/3] items-center justify-center border border-line bg-paper p-6 text-center">
      <div>
        <p className="mb-4 text-sm text-muted">O mapa do Google é carregado quando você pedir.</p>
        <button type="button" onClick={() => setLoaded(true)} className="inline-flex min-h-12 items-center justify-center bg-ink px-6 font-medium text-paper hover:bg-[#33363a]">
          Carregar mapa
        </button>
      </div>
    </div>
  );
}
