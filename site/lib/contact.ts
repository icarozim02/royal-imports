// Contato usado quando o catálogo não carrega (página de erro). O teste
// tests/unit/resilience.test.ts garante que é o mesmo número do seed.
export const FALLBACK_WHATSAPP = "5561991662978";

export const fallbackWhatsappHref = `https://wa.me/${FALLBACK_WHATSAPP}?text=${encodeURIComponent(
  "Olá! Tentei abrir o site da Royal e não carregou. Pode me ajudar?",
)}`;
