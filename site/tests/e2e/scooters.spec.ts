import { expect, test } from "@playwright/test";
test("hero opens the mobility page and navigation returns to the perfume catalog", async ({page}) => {
 await page.goto("/");
 await page.locator(".campaign-actions a[href='/scooters']").click();
 await expect(page).toHaveURL(/\/scooters$/);
 await expect(page.getByRole("heading", {level:1})).toHaveText("Um novo jeito de ir e vir.");
 await expect(page.locator("#scooters")).toContainText("Chegando em breve");
 await expect(page.getByRole("navigation",{name:"Seções"}).getByRole("link",{name:"Scooters"})).toHaveAttribute("aria-current","page");
 const href=await page.locator('#scooters a[data-wa-section="scooters"]').getAttribute('href');
 expect(href).toMatch(/^https:\/\/wa.me\//);
 expect(decodeURIComponent(href!)).toContain("scooters");
 await page.getByRole("navigation",{name:"Seções"}).getByRole("link",{name:"Perfumes",exact:true}).click();
 await expect(page).toHaveURL(/\/#perfumes$/);
 await expect(page.getByRole("tablist")).toBeVisible();
});
test("mobility page is readable with reduced motion at narrow and wide widths",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 for(const width of [360,390,768,1024,1440]){
  await page.setViewportSize({width,height:844});await page.goto("/scooters");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  await expect(page.locator(".scooter-concept figcaption")).toContainText("gerada por IA");
 }
});
