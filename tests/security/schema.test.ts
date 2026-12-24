import { describe, it, expect } from "vitest";
import { allProducts, getProductsByCategory } from "@/config/productsData";
import { getProductContentDoc } from "@/config/productContentData";
import { CATEGORY_CONTENT_LIST } from "@/config/categoryContentData";
import {
  buildCategorySchema,
  buildHomepageSchema,
  buildProductSchema,
  getProductSku,
  serializeJsonLd,
} from "@/lib/seo/schema";

type Node = Record<string, unknown>;
const graphOf = (s: { "@graph": Node[] }) => s["@graph"];
const nodeOfType = (s: { "@graph": Node[] }, type: string) =>
  graphOf(s).find((n) => n["@type"] === type);

describe("Product JSON-LD", () => {
  it("builds Organization, WebPage, Product and BreadcrumbList for every product", () => {
    for (const product of allProducts) {
      const schema = buildProductSchema(product, getProductContentDoc(product.slug));
      const url = `https://www.australiancustomboxes.com.au/product/${product.slug}/`;
      const productNode = nodeOfType(schema, "Product")!;

      expect(nodeOfType(schema, "Organization")).toBeDefined();
      expect(nodeOfType(schema, "WebPage")?.["@id"]).toBe(`${url}#webpage`);
      expect(productNode["@id"]).toBe(`${url}#product`);
      expect(productNode.url).toBe(url);
      expect(productNode.description).toBeTruthy();
      expect((productNode.image as string[]).every((u) => !u.includes(" "))).toBe(true);
      expect(productNode).toHaveProperty("offers");
      expect(nodeOfType(schema, "BreadcrumbList")).toBeDefined();
    }
  });

  it("gives every product a unique SKU", () => {
    const skus = allProducts.map(getProductSku);
    expect(new Set(skus).size).toBe(skus.length);
  });

  it("includes FAQPage with on-page FAQ text when the product has FAQs", () => {
    const product = allProducts.find((p) => (getProductContentDoc(p.slug)?.faqs.length ?? 0) > 0)!;
    const doc = getProductContentDoc(product.slug)!;
    const faq = nodeOfType(buildProductSchema(product, doc), "FAQPage")!;
    const first = (faq.mainEntity as Node[])[0];
    expect(first.name).toBe(doc.faqs[0].question);
    expect((first.acceptedAnswer as Node).text).toBe(doc.faqs[0].answer);
  });
});

describe("Category JSON-LD", () => {
  it("builds CollectionPage + ItemList listing the category products", () => {
    for (const cat of CATEGORY_CONTENT_LIST) {
      const products = getProductsByCategory(cat.slug);
      const schema = buildCategorySchema({
        slug: cat.slug,
        name: cat.title || cat.slug,
        description: cat.atAGlance,
        heroImage: cat.heroImage,
        products,
        faqs: cat.faqs,
      });
      const list = nodeOfType(schema, "ItemList")!;
      expect(nodeOfType(schema, "CollectionPage")?.mainEntity).toEqual({ "@id": list["@id"] });
      expect(list.numberOfItems).toBe(products.length);
      expect((list.itemListElement as Node[]).length).toBe(products.length);
    }
  });
});

describe("Homepage JSON-LD", () => {
  it("builds Organization, WebSite and WebPage nodes", () => {
    const schema = buildHomepageSchema();
    expect(nodeOfType(schema, "Organization")?.contactPoint).toBeDefined();
    expect(nodeOfType(schema, "WebSite")?.publisher).toEqual({
      "@id": "https://www.australiancustomboxes.com.au/#organization",
    });
    expect(nodeOfType(schema, "WebPage")?.inLanguage).toBe("en-AU");
  });
});

describe("serializeJsonLd", () => {
  it("escapes '<' so content cannot close the script tag", () => {
    expect(serializeJsonLd({ a: "</script><script>" })).not.toContain("<");
  });
});

describe("Product offers (pricing sheet)", () => {
  it("every product has an AUD AggregateOffer from its 1,000+ price to its 50-unit price", () => {
    for (const product of allProducts) {
      const doc = getProductContentDoc(product.slug);
      const offers = nodeOfType(buildProductSchema(product, doc), "Product")?.offers as Node | undefined;
      expect(offers, product.slug).toBeDefined();
      expect(offers?.["@type"]).toBe("AggregateOffer");
      expect(offers?.priceCurrency).toBe("AUD");
      expect(Number(offers?.lowPrice)).toBeGreaterThan(0);
      expect(Number(offers?.highPrice)).toBeGreaterThanOrEqual(Number(offers?.lowPrice));
      // The "From" price shown on the page and in schemaPrice is the lowest offer.
      expect(Number(offers?.lowPrice), product.slug).toBe(Number(doc?.schemaPrice));
      const tiers = offers?.offers as Node[];
      expect(tiers.length).toBe(offers?.offerCount);
      for (const tier of tiers) {
        expect(tier.price).toMatch(/^\d+\.\d{2}$/);
        expect(tier.availability).toBe("https://schema.org/InStock");
        expect((tier.eligibleQuantity as Node).minValue).toBeGreaterThanOrEqual(50);
        expect(String(tier.priceValidUntil)).toMatch(/^\d{4}-12-31$/);
      }
    }
  });

  it("does not invent ratings or reviews", () => {
    for (const product of allProducts) {
      const node = nodeOfType(buildProductSchema(product, getProductContentDoc(product.slug)), "Product");
      expect(node?.aggregateRating).toBeUndefined();
      expect(node?.review).toBeUndefined();
    }
  });
});
