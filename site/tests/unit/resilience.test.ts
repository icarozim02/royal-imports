import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import seed from "../../data/seed.json";
import { proxy } from "../../proxy";
import { FALLBACK_WHATSAPP, fallbackWhatsappHref } from "../../lib/contact";
import ErrorPage from "../../app/error";

function cspOf(): string {
  return (proxy(new NextRequest("http://localhost/")) as Response).headers.get("content-security-policy") ?? "";
}

describe("CSP", () => {
  it("libera só o mapa do Google em iframe e continua proibindo ser emoldurado", () => {
    const csp = cspOf();
    const frame = csp.split(";").map((s) => s.trim()).find((s) => s.startsWith("frame-src"));
    expect(frame).toBe("frame-src https://www.google.com");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("default-src 'self'");
  });
});

describe("contato de reserva", () => {
  it("é o mesmo WhatsApp do catálogo", () => {
    expect(FALLBACK_WHATSAPP).toBe(seed.settings.whatsapp);
    expect(fallbackWhatsappHref).toMatch(new RegExp(`^https://wa\\.me/${FALLBACK_WHATSAPP}\\?text=`));
  });
});

describe("página de erro", () => {
  it("fala português, oferece tentar de novo e leva ao WhatsApp", () => {
    const html = renderToStaticMarkup(createElement(ErrorPage, { error: new Error("x"), retry: () => {} }));
    expect(html).toContain("Tentar de novo");
    expect(html).toContain(`href="${fallbackWhatsappHref.replace(/&/g, "&amp;")}"`);
    expect(html).not.toMatch(/something went wrong/i);
  });
});
