/**
 * One URL per page. The official slugs (see the "Australian Custom Boxes Slugs" sheet) are:
 *   categories  /<category-slug>/
 *   products    /product/<product-slug>/
 *   pages       /about-us/, /samples/, /faq/, /materials/ … (canonical info-page slugs)
 *
 * Every other spelling of those pages (old aliases, "custom-" less product slugs, products
 * at the root, retired pages) is NOT built as a page; it gets a 308 redirect in vercel.json
 * to the official URL. tests/security/url-aliases.test.ts keeps vercel.json in sync.
 */
import { allProducts } from "./productsData";
import { CATEGORY_CONTENT_LIST } from "./categoryContentData";
import { INFO_PAGE_DOCS } from "./infoPagesData";
import { getAllMegaMenuSlugs } from "./megaMenuData";

/** Pages removed from the site, and where their visitors should go instead. */
export const RETIRED_PAGES: Record<string, string> = {
  "custom-packaging": "/products/",
  returns: "/return-policy/",
  "shipping-delivery": "/shipping-policy/",
};

/** Slugs that have their own app/ route folder (not built by app/[slug]). */
export const DEDICATED_ROUTES = new Set([
  "about-us",
  "get-a-quote",
  "thank-you",
  "contact-us",
  "privacy-policy",
  "terms-and-conditions",
  "return-policy",
  "shipping-policy",
  "login",
  "blog",
  "products",
  "product",
]);

/** old path (no slashes) -> official URL (with trailing slash). */
export function getAliasRedirects(): Record<string, string> {
  const map: Record<string, string> = {};
  const add = (from: string, to: string) => {
    if (from && `/${from}/` !== to && !(from in map)) map[from] = to;
  };

  for (const [from, to] of Object.entries(RETIRED_PAGES)) add(from, to);
  for (const category of CATEGORY_CONTENT_LIST) {
    for (const alias of category.aliases) add(alias, `/${category.slug}/`);
  }
  for (const doc of INFO_PAGE_DOCS) {
    for (const alias of doc.aliases ?? []) add(alias, `/${doc.slug}/`);
  }
  for (const product of allProducts) {
    const to = `/product/${product.slug}/`;
    add(product.slug, to);
    add(product.slug.replace(/^custom-/, ""), to);
  }
  return map;
}

/** Slugs app/[slug] should build: official categories, info pages and menu resource pages. */
export function getSlugPageParams(): string[] {
  const aliases = getAliasRedirects();
  const slugs = new Set<string>([
    ...CATEGORY_CONTENT_LIST.map((category) => category.slug),
    ...INFO_PAGE_DOCS.map((doc) => doc.slug),
    ...getAllMegaMenuSlugs(),
  ]);
  return [...slugs].filter(
    (slug) => !slug.includes("/") && !DEDICATED_ROUTES.has(slug) && !(slug in aliases),
  );
}
