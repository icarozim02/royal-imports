import { expect, test } from "@playwright/test";

test("CSP uses a fresh nonce and blocks injected inline scripts without breaking hydration", async ({ page, request }) => {
  const one = await request.get("/");
  const two = await request.get("/");
  const first = one.headers()["content-security-policy"];
  const second = two.headers()["content-security-policy"];
  expect(first).toContain("script-src 'self' 'nonce-");
  expect(first).toContain("'strict-dynamic'");
  expect(first).not.toBe(second);
  const scriptPolicy = first.split(";").find(s => s.trim().startsWith("script-src"))!;
  expect(scriptPolicy).not.toContain("'unsafe-inline'");
  expect(scriptPolicy).not.toContain("'unsafe-eval'");
  // Inject through the document parser; DevTools evaluate runs with elevated CSP privileges.
  await page.route("**/", async route => {
    const response = await route.fetch();
    const body = (await response.text()).replace("</body>", "<script>document.documentElement.dataset.injected='yes'</script></body>");
    await route.fulfill({ response, body });
  });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveAttribute("data-injected");
  await page.getByRole("searchbox").fill("perfume-que-nao-existe-no-catalogo");
  await expect(page.locator("[data-product-card]")).toHaveCount(0);
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(page.locator("[data-product-card]")).toHaveCount(8);
});

test("home responde 200 e tem lang pt-BR", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});

test("browser icon uses the Royal crest", async ({ page, request }) => {
  await page.goto("/");
  const icon = page.locator('link[rel="icon"][href*="/icon.svg"]');
  await expect(icon).toHaveAttribute("href", /\/icon\.svg/);
  await expect(page.locator('link[rel="icon"][href*="favicon.ico"]')).toHaveCount(0);
  const response = await request.get("/icon.svg");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/svg+xml");
});

test("local SEO uses confirmed facts and keeps the unconfigured preview unindexed", async ({ page, request }) => {
  await page.goto("/");
  const business = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(business["@type"]).toBe("Store");
  expect(business.address.addressLocality).toBe("Planaltina");
  expect(business.address.streetAddress).toBeUndefined();
  expect(business.aggregateRating).toBeUndefined();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/admin");
  expect(sitemap).not.toContain("localhost");
});

test("respostas públicas limitam enquadramento, MIME e exposição do referer", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("no-referrer");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["content-security-policy"]).toContain("object-src 'none'");
  expect(headers["x-powered-by"]).toBeUndefined();
});
