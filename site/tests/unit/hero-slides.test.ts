import { describe, expect, it } from "vitest";
import fixture from "../fixtures/seed.e2e.json";
import { seedSchema } from "../../lib/catalog/schema";
import { heroSlides } from "../../lib/catalog/hero-slides";
import type { Product } from "../../lib/catalog/types";
const base = seedSchema.parse(fixture).products.find(p => p.id === "e2e-destaque")!;
const product = (id: string, overrides: Partial<Product> = {}): Product => ({ ...base, id, featured: false, ...overrides });
describe("campaign selection", () => {
 it("fills a single featured perfume with eligible products in ranking order", () => {
  const ps = [product("later", {sort: 3}), product("featured", {featured: true, sort: 9}), product("first", {sort: 1}), product("extra", {sort: 4})];
  expect(heroSlides(ps).map(p=>p.id)).toEqual(["featured", "first", "later"]);
  expect(ps[0].id).toBe("later");
 });
 it("excludes unavailable items and duplicates, and handles zero or one", () => {
  const p=product("one");
  expect(heroSlides([p,p,product("hidden",{status:"oculto"}),product("out",{status:"esgotado"}),product("photo",{image_path:null}),product("scooter",{line:"scooter"})])).toEqual([p]);
  expect(heroSlides([])).toEqual([]);
 });
 it("preserves featured ranking ahead of all fallback products", () => {
  expect(heroSlides([product("fallback",{sort:0}),product("b",{featured:true,sort:2}),product("a",{featured:true,sort:1})]).map(p=>p.id)).toEqual(["a","b","fallback"]);
 });
});
