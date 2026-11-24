import { expect, test } from "@playwright/test";

type Va = [string, { name: string; data: Record<string, unknown> }];

// O Vercel Web Analytics expõe window.va; aqui ele vira um gravador. O clique não sai
// para o wa.me (preventDefault na bolha, depois do ouvinte de captura do site).
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { va: (...a: unknown[]) => void; __va: unknown[] };
    w.__va = [];
    w.va = (...a) => { w.__va.push(a); };
    document.addEventListener("click", (e) => {
      if ((e.target as Element).closest?.('a[href^="https://wa.me/"]')) e.preventDefault();
    });
  });
});

const events = async (page: import("@playwright/test").Page) =>
  ((await page.evaluate(() => (window as unknown as { __va: unknown[] }).__va)) as Va[]).filter(([kind]) => kind === "event");

test("clique no WhatsApp registra seção e produto, sem dado pessoal", async ({ page }) => {
  await page.goto("/#produto-e2e-promo");
  await page.getByRole("dialog").getByRole("link", { name: /Quero/ }).click();
  expect(await events(page)).toEqual([["event", { name: "whatsapp_click", data: { section: "gaveta", product: "e2e-promo" } }]]);

  await page.goto("/");
  await page.locator("[data-product-card]").first().getByRole("link").click();
  expect((await events(page))[0][1]).toEqual({ name: "whatsapp_click", data: { section: "vitrine", product: "e2e-destaque" } });
});

test("botão geral registra só a seção", async ({ page }) => {
  await page.goto("/");
  await page.locator("header").getByRole("link", { name: /WhatsApp/ }).click();
  expect((await events(page))[0][1]).toEqual({ name: "whatsapp_click", data: { section: "cabecalho", product: null } });
});

test("todo link do WhatsApp na página diz de que seção veio", async ({ page }) => {
  await page.goto("/");
  const missing = await page.locator('a[href^="https://wa.me/"]:not([data-wa-section])').count();
  expect(missing).toBe(0);
});
