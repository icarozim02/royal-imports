import { expect, test } from "@playwright/test";
test("hero opens the mobility page and navigation returns to the perfume catalog", async ({page}) => {
 await page.goto("/");
 await page.locator(".campaign-actions a[href='/scooters']").click();
 await expect(page).toHaveURL(/\/scooters$/);
 await expect(page.getByRole("heading", {level:1})).toHaveText("Mobilidade elétrica.");
 await expect(page.locator("#scooters")).toContainText("Chegando em breve");
 await expect(page.getByRole("navigation",{name:"Seções"}).getByRole("link",{name:"Scooters"})).toHaveAttribute("aria-current","page");
 const href=await page.locator('#scooters a[data-wa-section="busca-modelo"]').getAttribute('href');
 expect(href).toMatch(/^https:\/\/wa.me\//);
 expect(decodeURIComponent(href!)).toContain("modelo");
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
  await expect(page.locator(".campaign-disclosure")).toContainText("Cena conceitual");
  expect(await page.locator("[data-campaign-art] img").evaluate((img: HTMLImageElement) => img.currentSrc)).toContain("hero-mobilidade-");
 }
});

test("mobility campaign leads to catalog and model request", async ({page})=>{
 await page.goto("/scooters");
 const link=page.locator(".campaign-primary");
 await expect(link).toHaveAttribute("href","#scooters");
 await expect(page.locator(".campaign-secondary")).toHaveAttribute("href","#pedir-modelo");
});

test("active mobility navigation has readable contrast on the dark header", async ({page})=>{
 await page.goto("/scooters");
 const colors=await page.locator('header a[aria-current="page"]').evaluate(el=>({text:getComputedStyle(el).color,background:getComputedStyle(el.closest("header")!).backgroundColor}));
 const parse=(value:string)=>value.match(/[\d.]+/g)!.map(Number);
 const foreground=parse(colors.text), background=parse(colors.background);
 const alpha=background[3]??1;
 const solid=background.slice(0,3).map(c=>c*alpha+248*(1-alpha));
 const luminance=(rgb:number[])=>rgb.slice(0,3).map(c=>c/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);
 const values=[luminance(foreground),luminance(solid)].sort((a,b)=>b-a);
 expect((values[0]+.05)/(values[1]+.05)).toBeGreaterThanOrEqual(4.5);
});
