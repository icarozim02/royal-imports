"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon, WhatsAppIcon } from "@/components/ui/icons";
import { OldPrice, PriceTag, ProductPhoto, Strip, productMeta, tiersOf } from "@/components/ui/product-bits";
import { displayName } from "@/lib/catalog/select";
import { productSharePath } from "@/lib/catalog/share";
import type { Product } from "@/lib/catalog/types";
import { ProductGallery } from "./ProductGallery";

/**
 * Gaveta de notas sobre <dialog> modal: o navegador prende o foco dentro dela e
 * deixa o resto da página inerte. Esc e clique no fundo fecham; o foco volta para
 * quem abriu.
 */
export function ProductSheet({
  product,
  installments,
  href,
  onClose,
  returnFocus,
}: {
  product: Product | null;
  installments: number;
  href: string;
  onClose: () => void;
  returnFocus: HTMLElement | null;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  // Na saída a gaveta desliza com o conteúdo de quem estava aberto; não esvazia antes.
  const [shown, setShown] = useState({ product, installments, href });
  const [copyState, setCopyState] = useState("");
  if (product && product !== shown.product) {
    setShown({ product, installments, href });
    setCopyState("");
  }

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (product && !d.open) d.showModal();
    if (!product && d.open) d.close();
  }, [product]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handleClose = () => {
      onClose();
      returnFocus?.focus();
    };
    d.addEventListener("close", handleClose);
    return () => d.removeEventListener("close", handleClose);
  }, [onClose, returnFocus]);

  const view = product ?? shown.product;
  const inst = product ? installments : shown.installments;
  const link = product ? href : shown.href;
  const tiers = view ? tiersOf(view) : [];
  const soldOut = view?.status === "esgotado";

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {view ? (
        <div className="flex max-h-[inherit] min-h-full flex-col" data-sheet>
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 pt-5 pb-4 md:px-7 md:pt-7">
            <div className="flex items-center gap-4">
              {view.image_path ? (
                <ProductPhoto p={view} sizes="96px" className="w-[4.5rem] shrink-0 md:w-24" />
              ) : null}
              <div>
                <p className="font-typed text-xs tracking-[0.06em] text-muted">{productMeta(view)}</p>
                <h2 id="sheet-title" className="font-wide mt-1 text-xl leading-tight font-normal text-balance">
                  {displayName(view)}
                </h2>
                {soldOut ? (
                  <p className="mt-2 inline-block bg-ink px-2 py-0.5 font-typed text-xs tracking-[0.1em] text-paper uppercase">
                    Esgotado
                  </p>
                ) : null}
              </div>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center hover:bg-paper-deep"
              aria-label="Fechar"
            >
              <CloseIcon size={22} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6 md:px-7">
            <ProductGallery key={view.id} product={view} />
            {view.accords.length ? (
              <ul className="flex flex-wrap gap-2" aria-label="Acordes">
                {view.accords.map((a) => (
                  <li key={a} className="border border-line bg-strip px-2.5 py-1 font-typed text-[0.8125rem]">
                    {a}
                  </li>
                ))}
              </ul>
            ) : null}

            {tiers.length ? (
              <section aria-label="Notas" data-notes className={view.accords.length ? "mt-6" : ""}>
                <ul className="flex flex-col gap-3">
                  {tiers.map((t, i) => (
                    <Strip
                      as="li"
                      key={t.label}
                      cut={12}
                      faceClassName="px-4 py-3 pr-8"
                      className={i === 1 ? "mr-3" : i === 2 ? "mr-7" : ""}
                      data-sheet-tier={i}
                    >
                      <h3 className="font-typed text-xs font-bold tracking-[0.16em] text-muted uppercase">{t.label}</h3>
                      <p className="mt-1 font-typed text-[0.95rem] leading-snug">{t.notes.join(" · ")}</p>
                    </Strip>
                  ))}
                </ul>
              </section>
            ) : null}
            <button type="button" className="mt-5 min-h-11 text-sm underline" onClick={async () => {
              try {
                await navigator.clipboard.writeText(`${window.location.origin}${productSharePath(view.id)}`);
                setCopyState("Link copiado.");
              } catch { setCopyState("Copie o endereço desta página para compartilhar."); }
            }}>Copiar link deste perfume</button>
            <p className="text-sm text-muted" role="status">{copyState}</p>
          </div>

          <div className="border-t border-line px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:px-7 md:pb-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                {view.old_price_cents != null &&
                view.price_cents != null &&
                view.old_price_cents > view.price_cents ? (
                  <OldPrice cents={view.old_price_cents} className="block text-sm" />
                ) : null}
                <PriceTag cents={view.price_cents} className="block text-[2rem]" />
              </div>
              {inst > 1 && view.price_cents != null ? (
                <p className="pb-1 text-sm text-muted">até {inst}x sem juros</p>
              ) : null}
            </div>
            <a
              href={link}
              data-wa-section="gaveta"
              data-wa-product={view.id}
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-ink px-4 font-medium text-paper transition-colors hover:bg-[#33363a]"
            >
              <WhatsAppIcon size={18} />
              Quero este
              <span className="sr-only">: {displayName(view)}</span>
            </a>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
