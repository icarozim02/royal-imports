import { WhatsAppIcon } from "@/components/ui/icons";

export function WhatsAppFab({ href }: { href: string }) {
  return (
    <a
      href={href}
      aria-label="Chamar no WhatsApp"
      data-whatsapp-fab
      className="on-ink fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full bg-ink text-paper shadow-[0_8px_24px_-6px_rgb(30_32_35/0.45)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
