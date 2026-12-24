import { siteConfig } from "@/config/site";
import type { ProductItem } from "@/config/productsData";
import type { ProductContentDoc } from "@/config/productContentData";
import { getProductPricing } from "@/config/pricingData";

export const SITE_URL = siteConfig.url.replace(/\/$/, "");
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: `${SITE_URL}/`,
    logo: toAbsoluteUrl(siteConfig.branding.logo),
    areaServed: { "@type": "Country", name: "Australia" },
  };
}

export function buildWebSiteRef() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: siteConfig.name,
  };
}

export function buildFaqNode(pageUrl: string, faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Turns a site-relative path (which may contain spaces) into an absolute, encoded URL. */
export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return encodeURI(path);
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${encodeURI(normalized)}`;
}

/** Canonical product URL. Products also resolve at /[slug], but /product/[slug]/ is canonical. */
export function getProductUrl(product: ProductItem): string {
  return `${SITE_URL}/product/${product.slug}/`;
}

/** Stable SKU derived from the product id, e.g. "mailer-full-colour" → "ACB-MAILER-FULL-COLOUR". */
export function getProductSku(product: ProductItem): string {
  return `ACB-${product.id.toUpperCase()}`;
}

/**
 * Builds the product page JSON-LD graph:
 * Organization, WebPage, Product, BreadcrumbList and (when the page shows them) FAQPage.
 */
const SCHEMA_IN_STOCK = "https://schema.org/InStock";

/** Prices are reviewed yearly; offers stay valid until the end of next year. */
function priceValidUntil(now = new Date()): string {
  return `${now.getFullYear() + 1}-12-31`;
}

const formatPrice = (value: number) => value.toFixed(2);

const UNIT_PLURAL: Record<string, string> = { box: "boxes", bag: "bags", sheet: "sheets", sticker: "stickers" };

/**
 * Quantity-based offers from the pricing sheet: an AggregateOffer from the 1,000+ unit
 * price (the "From" price on the page) up to the 50-unit price, with one Offer per tier.
 */
export function buildProductOffers(product: ProductItem, productUrl: string, doc?: ProductContentDoc) {
  const pricing = getProductPricing(product.slug);
  const validUntil = priceValidUntil();
  const seller = { "@id": ORGANIZATION_ID };

  if (!pricing || pricing.tiers.length === 0) {
    const fallback = Number(doc?.schemaPrice || product.startingPrice.replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(fallback) || fallback <= 0) return undefined;
    return {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "AUD",
      price: formatPrice(fallback),
      priceValidUntil: validUntil,
      availability: SCHEMA_IN_STOCK,
      itemCondition: "https://schema.org/NewCondition",
      seller,
    };
  }

  const prices = pricing.tiers.map(([, price]) => price);
  return {
    "@type": "AggregateOffer",
    url: productUrl,
    priceCurrency: "AUD",
    lowPrice: formatPrice(Math.min(...prices)),
    highPrice: formatPrice(Math.max(...prices)),
    offerCount: pricing.tiers.length,
    availability: SCHEMA_IN_STOCK,
    seller,
    offers: pricing.tiers.map(([minQuantity, price]) => ({
      "@type": "Offer",
      name: `${minQuantity.toLocaleString("en-AU")}+ ${UNIT_PLURAL[pricing.unit] || pricing.unit}`,
      url: productUrl,
      priceCurrency: "AUD",
      price: formatPrice(price),
      priceValidUntil: validUntil,
      availability: SCHEMA_IN_STOCK,
      itemCondition: "https://schema.org/NewCondition",
      eligibleQuantity: { "@type": "QuantitativeValue", minValue: minQuantity, unitText: pricing.unit },
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: formatPrice(price),
        priceCurrency: "AUD",
        valueAddedTaxIncluded: true,
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitText: pricing.unit },
      },
      seller,
    })),
  };
}

export function buildProductSchema(product: ProductItem, doc?: ProductContentDoc) {
  const productUrl = getProductUrl(product);
  const name = doc?.h1 || product.title;
  const images = Array.from(new Set([product.image, ...product.gallery]))
    .filter(Boolean)
    .map(toAbsoluteUrl);
  const primaryImage = images[0];
  const offers = buildProductOffers(product, productUrl, doc);

  const graph: Record<string, unknown>[] = [
    buildOrganizationNode(),
    {
      "@type": "WebPage",
      "@id": `${productUrl}#webpage`,
      url: productUrl,
      name,
      isPartOf: buildWebSiteRef(),
      about: { "@id": `${productUrl}#product` },
      ...(primaryImage
        ? { primaryImageOfPage: { "@type": "ImageObject", url: primaryImage } }
        : {}),
    },
    {
      "@type": "Product",
      "@id": `${productUrl}#product`,
      name,
      url: productUrl,
      description: doc?.schemaProductDescription || product.description,
      image: images,
      sku: getProductSku(product),
      category: doc?.schemaCategory || `Packaging > ${product.categoryTitle}`,
      material: doc?.schemaMaterial || product.material,
      brand: { "@id": ORGANIZATION_ID },
      manufacturer: { "@id": ORGANIZATION_ID },
      countryOfOrigin: { "@type": "Country", name: "Australia" },
      ...(offers ? { offers } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: product.categoryTitle,
          item: `${SITE_URL}/${product.categorySlug}/`,
        },
        { "@type": "ListItem", position: 3, name, item: productUrl },
      ],
    },
  ];

  // FAQ schema only when the page renders this product's own FAQs (same text as on page).
  if (doc?.faqs && doc.faqs.length > 0) {
    graph.push(buildFaqNode(productUrl, doc.faqs));
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** Serializes JSON-LD safely for an inline <script> (prevents "</script>" breakouts). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/* ───────────────────────────── Category pages ───────────────────────────── */

export interface CategorySchemaInput {
  /** Canonical category slug, e.g. "custom-mailer-boxes". */
  slug: string;
  /** Visible category name, e.g. "Custom Mailer Boxes". */
  name: string;
  description: string;
  heroImage?: string;
  products: ProductItem[];
  faqs?: { question: string; answer: string }[];
  /** ItemList name; defaults to "<Category name> styles". */
  listName?: string;
  /** Resolves the display name used for each product (matches product page schema). */
  getProductName?: (product: ProductItem) => string;
}

export function buildCategorySchema(input: CategorySchemaInput) {
  const categoryUrl = `${SITE_URL}/${input.slug}/`;
  const nameOf = input.getProductName ?? ((p: ProductItem) => p.title);
  const stylesName = `${input.name.charAt(0)}${input.name.slice(1).toLowerCase()}`
    .replace(/ boxes$/, " box")
    .replace(/ bags$/, " bag")
    .replace(/ cartons$/, " carton");

  const graph: Record<string, unknown>[] = [
    buildOrganizationNode(),
    {
      "@type": "CollectionPage",
      "@id": `${categoryUrl}#webpage`,
      url: categoryUrl,
      name: input.name,
      description: input.description,
      isPartOf: buildWebSiteRef(),
      about: { "@type": "Thing", name: input.name },
      ...(input.heroImage
        ? { primaryImageOfPage: { "@type": "ImageObject", url: toAbsoluteUrl(input.heroImage) } }
        : {}),
      mainEntity: { "@id": `${categoryUrl}#itemlist` },
    },
    {
      "@type": "ItemList",
      "@id": `${categoryUrl}#itemlist`,
      name: input.listName ?? `${stylesName} styles`,
      numberOfItems: input.products.length,
      itemListElement: input.products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: nameOf(product),
        url: getProductUrl(product),
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: input.name, item: categoryUrl },
      ],
    },
  ];

  if (input.faqs && input.faqs.length > 0) {
    graph.push(buildFaqNode(categoryUrl, input.faqs));
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/* ─────────────────────────────── Homepage ─────────────────────────────── */

export function buildHomepageSchema() {
  const homeUrl = `${SITE_URL}/`;
  const sameAs = Object.values(siteConfig.links).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: siteConfig.name,
        url: homeUrl,
        logo: { "@type": "ImageObject", url: toAbsoluteUrl(siteConfig.branding.logo) },
        description:
          "Custom printed packaging made in Australia from 50 units. Mailer boxes, food boxes, bakery boxes, candle boxes, rigid boxes, paper bags and more, with free dieline, digital proof and Australia-wide shipping.",
        address: { "@type": "PostalAddress", ...siteConfig.contact.addressParts },
        areaServed: { "@type": "Country", name: "Australia" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: siteConfig.contact.email,
          areaServed: "AU",
          availableLanguage: "English",
        },
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: homeUrl,
        name: siteConfig.name,
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: "en-AU",
      },
      {
        "@type": "WebPage",
        "@id": `${homeUrl}#webpage`,
        url: homeUrl,
        name: "Custom Packaging Australia | Australian Custom Boxes",
        description:
          "Custom printed boxes and paper bags made in Australia from 50 units. Free dieline, digital proof and free Australia-wide shipping.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        inLanguage: "en-AU",
      },
    ],
  };
}
