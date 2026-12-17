import { describe, it, expect } from "vitest";
import { getAllRoutes, staticRoutes } from "@/config/routes";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/config/site";
import { getAllMegaMenuSlugs, megaMenuData } from "@/config/megaMenuData";
import { allProducts, getProductBySlug } from "@/config/productsData";
import { blogArticles } from "@/config/blogArticlesData";

describe("SEO & Sitemap Route Integrity", () => {
  it("verifies all registered routes have proper formatting and valid paths", () => {
    const routes = getAllRoutes();
    expect(routes.length).toBeGreaterThan(0);

    const validFrequencies = [
      "always",
      "hourly",
      "daily",
      "weekly",
      "monthly",
      "yearly",
      "never",
    ];

    routes.forEach((route) => {
      // Path must start with /
      expect(route.path.startsWith("/")).toBe(true);
      // Priority must be between 0.0 and 1.0
      expect(route.priority).toBeGreaterThanOrEqual(0);
      expect(route.priority).toBeLessThanOrEqual(1.0);
      // Valid change frequency
      expect(validFrequencies).toContain(route.changeFrequency);
    });
  });

  it("ensures there are no duplicate route paths", () => {
    const routes = getAllRoutes();
    const paths = routes.map((r) => r.path);
    const uniquePaths = new Set(paths);
    expect(uniquePaths.size).toBe(paths.length);
  });

  it("verifies sitemap output contains correct base URL", () => {
    const generated = sitemap();
    const baseUrl = siteConfig.url.replace(/\/$/, "");

    expect(generated.length).toBe(getAllRoutes().length);
    expect(generated.length).toBeGreaterThanOrEqual(staticRoutes.length);
    generated.forEach((entry) => {
      expect(entry.url.startsWith(baseUrl)).toBe(true);
      expect(entry.lastModified).toBeDefined();
    });
  });

  it("includes the blog and case studies page while excluding the retired industries page", () => {
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);

    expect(paths).toContain("/blog/");
    blogArticles.forEach((article) => {
      expect(paths).toContain(`/blog/${article.slug}/`);
    });
    expect(paths).toContain("/portfolio/");
    expect(paths).not.toContain("/industries/");
  });

  it("uses canonical product routes in the mega menu", () => {
    const canonicalProductSlugs = new Set(allProducts.map((product) => product.slug));

    Object.values(megaMenuData).forEach((category) => {
      category.cols.forEach((column) => {
        column.items.forEach((item) => {
          if (!item.href.startsWith("/product/")) return;

          const slug = item.href.replace(/^\/product\//, "");
          expect(canonicalProductSlugs.has(slug) || getProductBySlug(slug)?.slug).toBeTruthy();
        });
      });

      getAllMegaMenuSlugs().forEach((slug) => {
        expect(slug).not.toContain("product/");
      });
    });
  });
});


describe("Canonical host", () => {
  it("uses the www host for every sitemap URL", () => {
    for (const entry of sitemap()) {
      expect(entry.url.startsWith("https://www.australiancustomboxes.com.au/")).toBe(true);
    }
  });
});
