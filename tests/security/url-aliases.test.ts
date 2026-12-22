import { describe, expect, it } from "vitest";
import fs from "fs";
import { getAliasRedirects, getSlugPageParams } from "@/config/urlAliases";
import { allProducts } from "@/config/productsData";

interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
  has?: unknown;
}

const vercel = JSON.parse(fs.readFileSync("vercel.json", "utf8")) as { redirects: Redirect[] };

describe("one URL per page", () => {
  it("vercel.json has a 308 redirect for every alias, to the official URL", () => {
    const configured = new Map(
      vercel.redirects
        .filter((r) => !r.has)
        .map((r) => [r.source.replace(/^\//, "").replace("{/}?", ""), r] as const),
    );
    const expected = getAliasRedirects();
    expect([...configured.keys()].sort()).toEqual(Object.keys(expected).sort());
    for (const [from, to] of Object.entries(expected)) {
      expect(configured.get(from)?.destination).toBe(to);
      expect(configured.get(from)?.permanent).toBe(true);
    }
  });

  it("never builds an alias as its own page", () => {
    const aliases = getAliasRedirects();
    for (const slug of getSlugPageParams()) expect(aliases[slug]).toBeUndefined();
  });

  it("products live only under /product/", () => {
    const pages = new Set(getSlugPageParams());
    for (const product of allProducts) {
      expect(pages.has(product.slug)).toBe(false);
      expect(pages.has(product.slug.replace(/^custom-/, ""))).toBe(false);
    }
  });

  it("removed duplicates point to the official slugs", () => {
    const map = getAliasRedirects();
    expect(map["free-sample"]).toBe("/samples/");
    expect(map["free-samples"]).toBe("/samples/");
    expect(map["faqs"]).toBe("/faq/");
    expect(map["materials-library"]).toBe("/materials/");
    expect(map["how-to-order"]).toBe("/how-it-works/");
    expect(map["custom-packaging"]).toBe("/products/");
  });
});
