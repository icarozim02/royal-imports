import { expect, test } from "@playwright/test";

test("home responde 200 e tem lang pt-BR", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});
