import { expect, test, type Page } from "@playwright/test";
import seed from "../fixtures/seed.e2e.json";
import { formatPrice } from "../../lib/format";

// Movimento nunca pode esconder conteúdo: sem JS ou com movimento reduzido, tudo à vista
// sem rolar; com movimento, cada preço termina exatamente no texto formatado.

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

/** Elementos do <main> invisíveis por opacidade 0 ou preço com cor transparente. */
function invisible(page: Page) {
  return page.evaluate(() => {
    const out: string[] = [];
    const tag = (el: Element) =>
      `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${(el.textContent ?? "").trim().slice(0, 40)}"`;
    for (const el of document.querySelectorAll("main *")) {
      if (el.closest("dialog:not([open])")) continue;
      if (getComputedStyle(el).opacity === "0") out.push(`opacity 0: ${tag(el)}`);
    }
    for (const el of document.querySelectorAll("[data-price-value]")) {
      if (el.closest("dialog:not([open])")) continue;
      if (getComputedStyle(el).color === "rgba(0, 0, 0, 0)") out.push(`preço transparente: ${tag(el)}`);
    }
    return out;
  });
}

const priceByName = new Map(seed.products.map((p) => [p.name, p.price_cents]));
const shown = (cents: number) => formatPrice(cents).replace(" ", "");

for (const width of [390, 1440]) {
  test.describe(`movimento reduzido em ${width}px`, () => {
    test.use({ reducedMotion: "reduce", viewport: { width, height: width < 800 ? 844 : 900 } });

    test("todo o conteúdo visível sem rolar, sem erros no console", async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto("/");
      await expect(page.locator("html")).not.toHaveClass(/motion-ok/);
      expect(await invisible(page)).toEqual([]);
      await expect(page.locator(".price-roll")).toHaveCount(0);
      await expect(page.locator("html")).not.toHaveClass(/\blenis\b/);
      expect(errors).toEqual([]);
    });
  });
}

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("todo o conteúdo visível e preços no texto real", async ({ page }) => {
    await page.goto("/");
    expect(await invisible(page)).toEqual([]);
    await expect(page.locator("[data-product-card]").first().locator("[data-price]")).toHaveText(shown(25990));
  });
});

for (const width of [390, 1440]) {
  test.describe(`com movimento em ${width}px`, () => {
    test.use({ viewport: { width, height: width < 800 ? 844 : 900 } });

    test("preços rolam e terminam no texto exato; nada fica escondido; sem erros", async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto("/");
      const html = page.locator("html");
      await expect(html).toHaveClass(/motion-ok/);
      await expect(html).toHaveAttribute("data-motion-ready", "");

      // O texto real do preço está no DOM desde o começo (a camada que rola é aria-hidden).
      await expect(page.locator("[data-product-card]").first().locator("[data-price-value]")).toHaveText("259,90");
      // Prova de que a checagem enxerga o estado escondido: abaixo da dobra ainda há blocos por entrar.
      expect((await invisible(page)).length).toBeGreaterThan(0);

      // Rola a página inteira para disparar as entradas e os preços.
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 400) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(60);
      }

      await expect(page.locator(".price-roll")).toHaveCount(0, { timeout: 5000 });
      await expect(page.locator("[data-price-value][data-roll]:not([data-rolled])")).toHaveCount(0);

      await expect(page.locator("[data-product-card]").first().locator("[data-price]")).toHaveText(shown(25990));
      const cards = page.locator("[data-product-card]");
      expect(await cards.count()).toBeGreaterThan(0);
      for (const card of await cards.all()) {
        const name = (await card.locator("[data-open]").textContent())!.replace(": ver notas", "").trim();
        const cents = priceByName.get(name);
        expect(cents, name).toBeTruthy();
        await expect(card.locator("[data-price]")).toHaveText(shown(cents!));
      }

      expect(await invisible(page)).toEqual([]);
      expect(errors).toEqual([]);
    });
  });
}

test("com movimento, preço do hero e preço abaixo da dobra ficam visíveis antes de rolar", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion-ready", "");
  // O preço do hero não rola: nasce pronto.
  await expect(page.locator("#hero-title")).toBeVisible();
  const state = await page.evaluate(() => {
    const color = (el: Element) => getComputedStyle(el).color;
    const hero = document.querySelector("#hero-title")!;
    const below = [...document.querySelectorAll("[data-product-card] [data-price-value]")].find(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    return {
      hero: color(hero),
      below: below ? color(below) : null,
      belowText: below?.textContent ?? null,
      belowRolling: below?.hasAttribute("data-rolling") ?? null,
    };
  });
  expect(state.hero).not.toBe("rgba(0, 0, 0, 0)");
  expect(state.below, "deveria haver um card abaixo da dobra").not.toBeNull();
  expect(state.below).not.toBe("rgba(0, 0, 0, 0)");
  expect(state.belowRolling).toBe(false);
  expect(state.belowText).toMatch(/^\d{1,3}(\.\d{3})*,\d{2}$/);
});

test("título do hero tem nome acessível inteiro, palavras soltas ficam fora da árvore", async ({ page }) => {
  await page.goto("/");
  const title = "Mobilidade e estilo premium.";
  const h1 = page.getByRole("heading", { level: 1, name: title, exact: true });
  await expect(h1).toHaveAttribute("aria-label", title);
  const words = h1.locator("span[aria-hidden]");
  expect(await words.count()).toBe(2);
  for (const w of await words.all()) await expect(w).toHaveAttribute("aria-hidden", "true");
});

test("gaveta abre e fecha com animação, interrompível, sem quebrar o foco", async ({ page }) => {
  await page.goto("/");
  const trigger = page.locator("[data-product-card] [data-open]").first();
  await trigger.click();
  const sheet = page.getByRole("dialog");
  await expect(sheet).toBeVisible();
  // Fecha no meio da entrada e reabre: a transição retoma de onde está.
  await page.keyboard.press("Escape");
  await trigger.click();
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("heading", { level: 2 })).toHaveText("Destaque Teste");
  await expect
    .poll(() => sheet.evaluate((d) => getComputedStyle(d).transform), { timeout: 2000 })
    .toBe("none");
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(trigger).toBeFocused();
});
