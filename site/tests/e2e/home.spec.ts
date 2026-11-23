import { expect, test, type Page } from "@playwright/test";
import { forbiddenRegex } from "../fixtures/forbidden-names";

// Roda contra tests/fixtures/seed.e2e.json (ver playwright.config.ts).
const WA = /^https:\/\/wa\.me\/5561991662978/;
const cards = (page: Page) => page.locator("[data-product-card]");

test.describe("home", () => {
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    test(`sem rolagem horizontal em ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const { sw, iw } = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
      }));
      expect(sw).toBeLessThanOrEqual(iw);
    });
  }

  test("hero mostra o perfume em destaque e Scooters mostra Chegando em breve", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#topo");
    await expect(hero.getByRole("heading", { level: 1 })).toHaveText("Perfume árabe original. O melhor preço da região.");
    await expect(hero.locator("[data-hero-stage]")).toContainText("Destaque Teste");
    await expect(hero.getByRole("img", { name: "Destaque Teste, Perfumes Árabes", exact: true })).toBeVisible();
    await expect(hero.locator("[data-hero-strip]")).toHaveCount(3);
    await expect(page.locator("#scooters")).toContainText("Chegando em breve");
    await expect(page.locator("#scooters a[href^='https://wa.me/']")).toHaveCount(1);
  });

  test("Quero este do primeiro card leva ao WhatsApp com o produto", async ({ page }) => {
    await page.goto("/");
    const link = cards(page).first().getByRole("link", { name: "Quero este" });
    await expect(link).toHaveAttribute("href", WA);
    const href = (await link.getAttribute("href"))!;
    expect(decodeURIComponent(href)).toContain("*Destaque Teste*");
  });

  test("hero vende o destaque na primeira dobra sem sobrepor preço e botão", async ({ page }) => {
    for (const width of [360, 390, 768]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      const link = page.locator("[data-hero-ctas] a[href^='https://wa.me/']");
      expect(decodeURIComponent((await link.getAttribute("href"))!)).toContain("*Destaque Teste*");
      const cta = (await link.boundingBox())!;
      const price = (await page.locator("[data-hero-price]").boundingBox())!;
      expect(cta.y + cta.height, `${width}px: CTA na primeira dobra`).toBeLessThanOrEqual(844);
      expect(cta.y >= price.y + price.height || cta.x >= price.x + price.width).toBe(true);
    }
  });

  test("Brand Collection + Feminino mostra só esses; esgotado continua indo ao WhatsApp", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("tab", { name: /Brand Collection/ }).click();
    await page.getByRole("button", { name: "Feminino", exact: true }).click();
    await expect(cards(page)).toHaveCount(3);
    for (const c of await cards(page).all()) {
      await expect(c).toHaveAttribute("data-line", "brand_25");
      await expect(c).toHaveAttribute("data-gender", "feminino");
    }
    const soldOut = cards(page).filter({ hasText: "Brand Nº 423" });
    await expect(soldOut).toContainText("Esgotado");
    await expect(soldOut.getByRole("link", { name: "Quero este" })).toHaveAttribute("href", WA);
  });

  test("Promoções mostra só produto com preço antigo", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Promoções" }).click();
    await expect(cards(page)).toHaveCount(1);
    await expect(cards(page).first()).toContainText("Promo Teste");
    await expect(cards(page).first().locator("s")).toContainText("R$ 259,90");
  });

  test("mostra 8 cards e Ver mais traz o resto, sem os ocultos", async ({ page }) => {
    await page.goto("/");
    await expect(cards(page)).toHaveCount(8);
    await page.getByRole("button", { name: /^Ver mais/ }).click();
    await expect(cards(page)).toHaveCount(12);
    await expect(page.getByRole("button", { name: /^Ver mais/ })).toHaveCount(0);
    await expect(page.getByText("Oculto Teste")).toHaveCount(0);
  });

  test("tocar no card abre a gaveta com Topo/Coração/Base; Esc fecha e devolve o foco", async ({ page }) => {
    await page.goto("/");
    const trigger = cards(page).first().locator("[data-open]");
    await trigger.click();
    const sheet = page.getByRole("dialog");
    await expect(sheet).toBeVisible();
    for (const t of ["Topo", "Coração", "Base"]) {
      await expect(sheet.getByRole("heading", { name: t, exact: true })).toBeVisible();
    }
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("clique no fundo fecha a gaveta", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await cards(page).first().locator("[data-open]").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.mouse.click(40, 450);
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("produto sem foto e sem notas vira card tipográfico, sem notas vazias", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("tab", { name: /Arabic Collection/ }).click();
    const card = cards(page).filter({ hasText: "Sem Foto Nº T001" });
    await expect(card.locator("[data-fallback]")).toBeVisible();
    await expect(card.locator("img")).toHaveCount(0);
    await expect(card.locator("[data-card-strip]")).toHaveCount(0);
    await card.locator("[data-open]").click();
    const sheet = page.getByRole("dialog");
    await expect(sheet).toBeVisible();
    await expect(sheet.locator("[data-notes]")).toHaveCount(0);
    await expect(sheet.getByText("Topo", { exact: true })).toHaveCount(0);
    await expect(sheet.getByRole("link", { name: "Quero este" })).toHaveAttribute("href", WA);
  });

  test("nenhum texto da página tem nome de grife", async ({ page }) => {
    await page.goto("/");
    // Passa por todas as abas e pelo Ver mais para o texto de todos os cards existir.
    let text = "";
    for (const tab of ["Árabes", "Arabic Collection", "Brand Collection"]) {
      await page.getByRole("tab", { name: new RegExp(tab) }).click();
      const more = page.getByRole("button", { name: /^Ver mais/ });
      while (await more.count()) await more.click();
      text += await page.locator("body").innerText();
    }
    expect(text).not.toMatch(forbiddenRegex());
  });
  test("em 390px o WhatsApp fixo nunca cobre os CTAs do hero e aparece ao rolar", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const fab = page.locator("[data-whatsapp-fab]");
    const intersects = (a: { x: number; y: number; width: number; height: number }, b: typeof a) =>
      a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    for (const y of [0, 200, 400]) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(250);
      if (!(await fab.isVisible())) continue;
      const f = (await fab.boundingBox())!;
      for (const cta of await page.locator("[data-hero-ctas] a").all()) {
        expect(intersects(f, (await cta.boundingBox())!)).toBe(false);
      }
    }
    await page.locator("#perfumes").scrollIntoViewIfNeeded();
    await expect(fab).toBeVisible();
  });

  test("destaque nota por nota não repete o produto do hero", async ({ page }) => {
    await page.goto("/");
    const featured = page.locator("[data-featured]");
    await expect(featured.getByRole("heading", { level: 2 })).toHaveText("Promo Teste, nota por nota");
    await expect(featured).not.toContainText("Destaque Teste");
  });

  test("links Quero este têm nomes acessíveis distintos", async ({ page }) => {
    await page.goto("/");
    const names = await cards(page).getByRole("link").evaluateAll((els) => els.map((e) => e.textContent?.trim()));
    expect(new Set(names).size).toBe(names.length);
    await expect(cards(page).first().getByRole("link", { name: /^Quero este\s*:\s*Destaque Teste$/ })).toBeVisible();
  });

  test("foco no rodapé grafite usa anel cor de papel", async ({ page }) => {
    await page.goto("/");
    const link = page.locator("footer a").first();
    await link.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    const color = await link.evaluate((el) => getComputedStyle(el).outlineColor);
    expect(color).toBe("rgb(248, 248, 246)");
  });
});
