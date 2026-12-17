import { CATEGORY_CONTENT_LIST } from "./categoryContentData";
import { INFO_PAGE_DOCS } from "./infoPagesData";
import { allProducts } from "./productsData";
import { blogArticles } from "./blogArticlesData";

export interface RouteItem {
  path: string;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
  lastModified?: Date;
  title?: string;
  category?: string;
}

const INFO_PRIORITY_MAP: Record<string, number> = {
  "how-it-works": 0.8,
  samples: 0.8,
  materials: 0.7,
  "artwork-guidelines": 0.7,
  "dieline-templates": 0.7,
  portfolio: 0.7,
  faq: 0.7,
  reviews: 0.6,
};

/**
 * Static & Core Canonical Routes
 * Note: /thank-you is intentionally excluded (noindex), and alias routes
 * (/returns, /shipping-delivery, etc.) are omitted in favour of canonicals.
 */
export const staticRoutes: RouteItem[] = [
  {
    path: "/",
    changeFrequency: "weekly",
    priority: 1.0,
    title: "Home",
  },
  {
    path: "/get-a-quote",
    changeFrequency: "weekly",
    priority: 0.9,
    title: "Get a Free Quote",
  },
  {
    path: "/products",
    changeFrequency: "weekly",
    priority: 0.9,
    title: "All Products",
  },
  {
    path: "/about-us",
    changeFrequency: "monthly",
    priority: 0.8,
    title: "About Us",
  },
  {
    path: "/contact-us",
    changeFrequency: "monthly",
    priority: 0.8,
    title: "Contact Us",
  },
  {
    path: "/blog",
    changeFrequency: "weekly",
    priority: 0.7,
    title: "Blog",
  },
  {
    path: "/privacy-policy",
    changeFrequency: "yearly",
    priority: 0.3,
    title: "Privacy Policy",
  },
  {
    path: "/terms-and-conditions",
    changeFrequency: "yearly",
    priority: 0.3,
    title: "Terms & Conditions",
  },
  {
    path: "/return-policy",
    changeFrequency: "yearly",
    priority: 0.3,
    title: "Return Policy",
  },
  {
    path: "/shipping-policy",
    changeFrequency: "yearly",
    priority: 0.3,
    title: "Shipping Policy",
  },
];

/**
 * All canonical indexable routes for sitemap.xml:
 * Core pages + Info guides + 11 Category pages + 71 Product pages.
 */
export function getAllRoutes(): RouteItem[] {
  const excludedInfoPageSlugs = new Set(["industries"]);
  const infoRoutes: RouteItem[] = INFO_PAGE_DOCS.filter(
    (doc) => !excludedInfoPageSlugs.has(doc.slug)
  ).map((doc) => ({
    path: `/${doc.slug}`,
    changeFrequency: "monthly",
    priority: INFO_PRIORITY_MAP[doc.slug] ?? 0.7,
    title: doc.breadcrumbLabel,
    category: "guides",
  }));

  const categoryRoutes: RouteItem[] = CATEGORY_CONTENT_LIST.map((cat) => ({
    path: `/${cat.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
    title: cat.title || cat.metaTitle,
    category: "categories",
  }));

  const productRoutes: RouteItem[] = allProducts.map((product) => ({
    path: `/product/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
    title: product.title,
    category: product.categorySlug,
  }));

  const blogRoutes: RouteItem[] = blogArticles.map((article) => ({
    path: `/blog/${article.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
    title: article.title,
    category: "blog",
  }));

  return [
    ...staticRoutes,
    ...infoRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...blogRoutes,
  ];
}
