import { expect, test } from "@playwright/test";
test("campaign uses art direction and downloads only the matching viewport image", async ({page})=>{
 for(const [width,source] of [[390,"hero-royal-mobile-v1"],[1440,"hero-royal-desktop-v1"]] as const){
  await page.setViewportSize({width,height:900});await page.goto("/");
  const img=page.locator("[data-campaign-art] img");await expect(img).toBeVisible();
  expect(await img.evaluate((el: HTMLImageElement)=>el.currentSrc)).toContain(source);
  await expect(img).toHaveAttribute("fetchpriority","high");
  const loaded=await page.evaluate(()=>performance.getEntriesByType("resource").map(e=>e.name).filter(n=>n.includes("hero-royal-")));
  expect(loaded.every(n=>n.includes(source))).toBe(true);
 }
});
test("reduced motion keeps the campaign and both destinations available",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");
 await page.locator(".campaign-actions").getByRole("link",{name:"Ver perfumes"}).click();
 await expect(page.getByRole("tablist")).toBeVisible();
 await expect(page.getByRole("dialog")).toBeHidden();
});
