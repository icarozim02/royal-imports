import { afterEach, expect, it } from "vitest";
import { canIndexSite, siteOrigin } from "../../lib/site-origin";
import sitemap from "../../app/sitemap";
import robots from "../../app/robots";

const previous = process.env.SITE_URL;
const savedIndexable = process.env.SITE_INDEXABLE;
const savedVercel = process.env.VERCEL_ENV;
afterEach(() => {
  for (const [key, value] of Object.entries({ SITE_URL: previous, SITE_INDEXABLE: savedIndexable, VERCEL_ENV: savedVercel })) {
    if (value == null) delete process.env[key]; else process.env[key] = value;
  }
});

it("does not invent a canonical domain or publish a preview sitemap", () => {
  delete process.env.SITE_URL;
  expect(siteOrigin()).toBeNull();
  expect(sitemap()).toEqual([]);
  expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
});

it("only accepts a clean HTTPS origin and never includes admin URLs", () => {
  for (const value of ["http://example.com", "https://user:pass@example.com", "https://example.com/admin", "https://example.com/?x=1", "javascript:alert(1)"]) expect(siteOrigin(value)).toBeNull();
  process.env.SITE_URL = "https://example.com/";
  process.env.SITE_INDEXABLE = "true";
  delete process.env.VERCEL_ENV;
  expect(sitemap()).toEqual([{ url: "https://example.com", changeFrequency: "weekly", priority: 1 }, { url: "https://example.com/scooters", changeFrequency: "weekly", priority: 0.7 }]);
  expect(robots()).toMatchObject({ sitemap: "https://example.com/sitemap.xml" });
});

it("does not index preview deployments even when they inherit production settings", () => {
  process.env.SITE_URL = "https://example.com";
  process.env.SITE_INDEXABLE = "true";
  process.env.VERCEL_ENV = "preview";
  expect(canIndexSite()).toBe(false);
  expect(sitemap()).toEqual([]);
  process.env.VERCEL_ENV = "production";
  expect(canIndexSite()).toBe(true);
});
