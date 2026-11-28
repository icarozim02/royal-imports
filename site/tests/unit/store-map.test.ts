import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { StoreMap } from "../../components/sections/StoreMap";

describe("mapa externo", () => {
  it("não envia a URL do Google no HTML inicial", () => {
    const html = renderToStaticMarkup(createElement(StoreMap, { address: "Rua Exemplo, Planaltina-DF" }));
    expect(html).toContain("Carregar mapa");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("google.com/maps");
  });
});
