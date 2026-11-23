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
