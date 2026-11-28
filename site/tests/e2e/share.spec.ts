import { expect, test } from "@playwright/test";

// Link colado no WhatsApp/Instagram precisa de título, texto e imagem.
test("prévia de link tem título, descrição e imagem de compartilhamento", async ({ page, request }) => {
  await page.goto("/");
  const meta = (p: string) => page.locator(`meta[property="${p}"]`).first();
  await expect(meta("og:title")).toHaveAttribute("content", /Royal Imports/);
  await expect(meta("og:description")).toHaveAttribute("content", /Planaltina-DF/);
  await expect(meta("og:locale")).toHaveAttribute("content", "pt_BR");
  await expect(meta("og:site_name")).toHaveAttribute("content", "Royal Imports");
  await expect(meta("og:image:width")).toHaveAttribute("content", "1200");
  await expect(meta("og:image:height")).toHaveAttribute("content", "630");
  await expect(meta("og:image:alt")).toHaveAttribute("content", /Royal Imports/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

  const src = await meta("og:image").getAttribute("content");
  expect(src).toMatch(/^https?:\/\//);
  const image = await request.get(new URL(src!).pathname + new URL(src!).search);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  expect((await image.body()).length).toBeGreaterThan(10_000);
});

// O WhatsApp lê só o HTML do servidor: /p/<id> traz título e frasco do perfume.
test("link do perfume tem prévia própria, abre a gaveta e o link antigo continua valendo", async ({ page, request }) => {
  // O robô do WhatsApp recebe os metadados no <head> (sem streaming); é o que ele lê.
  const res = await request.get("/p/e2e-destaque", { headers: { "user-agent": "WhatsApp/2.24.1.0 A" } });
  const html = (await res.text()).split("</head>")[0];
  expect(html).toMatch(/<meta property="og:title" content="Destaque Teste \| Royal Imports"/);
  expect(html).not.toMatch(/og:description" content="[^"]*R\$/);
  const src = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  expect(src).toContain("/p/e2e-destaque/opengraph-image");
  const image = await request.get(new URL(src!.replace(/&amp;/g, "&")).pathname + new URL(src!.replace(/&amp;/g, "&")).search);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  const home = await request.get("/opengraph-image");
  expect((await image.body()).equals(await home.body())).toBe(false);

  await page.goto("/p/e2e-destaque");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("Destaque Teste");
  await expect(page).toHaveURL(/\/#produto-e2e-destaque$/);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/$/);

  await page.goto("/#produto-e2e-promo");
  await expect(dialog).toBeVisible();
});

test("link de perfume oculto ou desconhecido mostra a home sem gaveta", async ({ page, request }) => {
  for (const id of ["e2e-oculto", "nao-existe"]) {
    const html = await (await request.get(`/p/${id}`, { headers: { "user-agent": "WhatsApp/2.24.1.0 A" } })).text();
    expect(html).toMatch(/<meta property="og:title" content="Royal Imports \| Perfume árabe/);
    expect(html).not.toContain("Royal Imports | Royal Imports");
    await page.goto(`/p/${id}`);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("dialog")).toBeHidden();
  }
});

test("copiar link do perfume copia o endereço /p/<id>", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#produto-e2e-destaque");
  await page.getByRole("dialog").getByRole("button", { name: "Copiar link deste perfume" }).click();
  await expect(page.getByRole("dialog")).toContainText("Link copiado.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/\/p\/e2e-destaque$/);
});

// LCP: o frasco do hero pede prioridade alta já no HTML e nunca é lazy.
test("imagem da campanha sai com fetchpriority alta", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const img = html.match(/<picture class="campaign-art"[\s\S]*?<img[^>]*>/)?.[0] ?? "";
  expect(img).toContain('fetchPriority="high"');
  expect(img).not.toContain('loading="lazy"');
});
