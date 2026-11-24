"use client";

import { useEffect } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { fallbackWhatsappHref } from "@/lib/contact";

// Se o catálogo não carregar (banco fora do ar, dado inválido), a pessoa
// ainda consegue comprar: tenta de novo ou fala direto com o Deyvid.
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="conteudo" className="mx-auto flex w-full max-w-[100rem] flex-1 flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
      <p className="font-typed text-sm tracking-[0.12em] text-muted uppercase">Royal Imports · Planaltina-DF</p>
      <h1 className="font-wide mt-4 max-w-[18ch] text-[clamp(2.25rem,7vw,4rem)] leading-[1.02] font-light tracking-[-0.035em] text-balance">
        A vitrine não carregou agora.
      </h1>
      <p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-relaxed text-muted">
        Pode ser a conexão ou uma instabilidade do nosso lado. Tenta de novo, ou chama o Deyvid no WhatsApp: ele passa
        preço e disponibilidade na hora.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={fallbackWhatsappHref} className="royal-button" data-wa-section="erro">
          <WhatsAppIcon size={18} />
          Chamar no WhatsApp
        </a>
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex min-h-12 items-center justify-center border border-ink px-6 font-medium transition-colors hover:bg-ink hover:text-paper"
        >
          Tentar de novo
        </button>
      </div>
    </main>
  );
}
