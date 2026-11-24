import { expect, test } from "@playwright/test";

const stageName = (page: import("@playwright/test").Page) => page.locator("[data-hero-stage] .hero-product-label .font-wide");

// O topo gira os Destaques do painel a cada 6 s; o primeiro vem pintado do servidor.
test("topo gira os destaques, pausa no botão e troca preço e WhatsApp juntos", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await expect(stageName(page)).toHaveText("Destaque Teste");
  const cta = page.locator("[data-hero-ctas] a.royal-button");
  await expect(cta).toHaveAttribute("data-wa-product", "e2e-destaque");
  await page.mouse.move(0, 0);
  await page.clock.runFor(6500);
  await expect(stageName(page)).not.toHaveText("Destaque Teste");
  await expect(cta).toHaveAttribute("data-wa-product", "e2e-arabe-0");

  await page.getByRole("button", { name: "Pausar destaques" }).click();
  await page.mouse.move(0, 0);
  await page.clock.runFor(20000);
  await expect(cta).toHaveAttribute("data-wa-product", "e2e-arabe-0");

  await page.getByRole("button", { name: /Mostrar Destaque Teste/ }).click();
  await expect(stageName(page)).toHaveText("Destaque Teste");
});

test("com movimento reduzido o topo não gira sozinho, mas os pontos funcionam", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pausar destaques" })).toHaveCount(0);
  await page.clock.runFor(20000);
  await expect(stageName(page)).toHaveText("Destaque Teste");
  await page.getByRole("group", { name: "Perfumes em destaque" }).getByRole("button").nth(1).click();
  await expect(page.locator("[data-hero-ctas] a.royal-button")).toHaveAttribute("data-wa-product", "e2e-arabe-0");
});
