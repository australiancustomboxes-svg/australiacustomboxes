import { describe, expect, it } from "vitest";
import { getSearchIndex, searchSite } from "@/lib/search/siteSearch";
import { allProducts } from "@/config/productsData";

describe("header site search", () => {
  it("indexes every product with a canonical trailing-slash URL", () => {
    const index = getSearchIndex();
    for (const product of allProducts) {
      expect(index.some((e) => e.href === `/product/${product.slug}/`)).toBe(true);
    }
    expect(index.every((e) => e.href.startsWith("/") && e.href.endsWith("/"))).toBe(true);
  });

  it("finds categories and products by plain words", () => {
    expect(searchSite("mailer boxes")[0].href).toBe("/custom-mailer-boxes/");
    expect(searchSite("pizza").map((r) => r.href)).toContain("/product/custom-pizza-boxes/");
    expect(searchSite("bags").some((r) => r.href === "/custom-paper-bags/")).toBe(true);
    expect(searchSite("full colour mailer").map((r) => r.href)).toContain(
      "/product/custom-full-color-mailer-boxes/",
    );
  });

  it("returns nothing for empty or unmatched queries", () => {
    expect(searchSite("   ")).toEqual([]);
    expect(searchSite("zzqqxx")).toEqual([]);
  });

  it("does not surface the retired industries page", () => {
    expect(getSearchIndex().some((e) => e.href === "/industries/")).toBe(false);
  });
});
