import { allProducts } from "@/config/productsData";
import { CATEGORY_CONTENT_LIST } from "@/config/categoryContentData";
import { blogArticles } from "@/config/blogArticlesData";
import { INFO_PAGE_DOCS } from "@/config/infoPagesData";
import { POLICY_DOCUMENTS } from "@/config/policyPagesData";
import { PRODUCT_CONTENT_MAP } from "@/config/productContentData";

export type SearchResultType = "Product" | "Category" | "Guide" | "Page";

export interface SearchEntry {
  title: string;
  href: string;
  type: SearchResultType;
  /** Secondary line shown under the title (e.g. the product's category). */
  context?: string;
  /** Product / category image for the result row. */
  image?: string;
  /** Normalised title. */
  titleKey: string;
  /** Normalised keywords (category, material, tags, aliases …). */
  keywordKey: string;
  /** Normalised page copy (descriptions, headings, FAQ questions). */
  bodyKey: string;
  /** Original page copy, used to build a snippet when only the body matches. */
  body: string;
}

export interface SearchResult extends SearchEntry {
  /** Short excerpt around the match when the match came from the page copy. */
  snippet?: string;
}

/** Info pages that are retired / not meant to be found through search. */
const HIDDEN_INFO_SLUGS = new Set(["industries"]);

/** Common shopper words mapped to the words the site uses. */
const SYNONYMS: Record<string, string[]> = {
  carton: ["box"],
  cardboard: ["corrugated", "paperboard"],
  shipping: ["mailer"],
  postal: ["mailer"],
  courier: ["mailer", "shipping"],
  takeaway: ["food"],
  takeout: ["food"],
  cosmetic: ["cosmetics"],
  makeup: ["cosmetics"],
  beauty: ["cosmetics", "skincare"],
  bakery: ["bakery", "cake", "cupcake", "pastry"],
  cake: ["cake", "bakery"],
  chip: ["french", "fry"],
  chips: ["french", "fry"],
  fries: ["fry"],
  bag: ["bag"],
  sack: ["bag"],
  luxury: ["rigid", "luxury"],
  premium: ["rigid", "luxury"],
  magnet: ["magnetic"],
  drawer: ["sliding", "drawer"],
  logo: ["custom", "printed"],
  eco: ["kraft", "recyclable", "sustainability"],
  green: ["kraft", "recyclable", "sustainability"],
  price: ["quote", "cost"],
  pricing: ["quote", "cost"],
  cost: ["quote", "cost"],
  sample: ["sample"],
  delivery: ["shipping"],
  refund: ["return"],
  phone: ["contact"],
  email: ["contact"],
};

export function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/colour/g, "color")
    .replace(/favour/g, "favor")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function makeEntry(input: {
  title: string;
  href: string;
  type: SearchResultType;
  keywords?: string[];
  body?: string[];
  context?: string;
  image?: string;
}): SearchEntry {
  const body = (input.body || []).filter(Boolean).join(" · ");
  return {
    title: input.title,
    href: input.href,
    type: input.type,
    context: input.context,
    image: input.image,
    titleKey: normalise(input.title),
    keywordKey: normalise((input.keywords || []).join(" ")),
    bodyKey: normalise(body),
    body,
  };
}

let cachedIndex: SearchEntry[] | null = null;
let cachedVocabulary: string[] | null = null;

export function getSearchIndex(): SearchEntry[] {
  if (cachedIndex) return cachedIndex;

  const entries: SearchEntry[] = [];

  for (const category of CATEGORY_CONTENT_LIST) {
    const title =
      category.title ||
      category.slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    entries.push(
      makeEntry({
        title,
        href: `/${category.slug}/`,
        type: "Category",
        keywords: [...(category.aliases || []), category.materialSummary],
        body: [
          category.heroDescription,
          category.atAGlance,
          ...category.guideSections.map((section) => section.heading),
          ...category.faqs.map((faq) => faq.question),
        ],
        context: "Category",
        image: category.heroImage,
      }),
    );
  }

  for (const product of allProducts) {
    const doc = PRODUCT_CONTENT_MAP[product.slug];
    entries.push(
      makeEntry({
        title: product.title,
        href: `/product/${product.slug}/`,
        type: "Product",
        keywords: [product.categoryTitle, product.material, ...product.tags, ...product.industry],
        body: doc
          ? [
              doc.shortDescription,
              doc.atAGlance,
              ...doc.specRows.map((row) => `${row.label} ${row.value}`),
              ...doc.longDescriptionSections.map((s) => `${s.headingNormal} ${s.headingItalic || ""}`),
              ...doc.faqs.map((faq) => faq.question),
            ]
          : [product.description],
        context: product.categoryTitle,
        image: product.image,
      }),
    );
  }

  for (const article of blogArticles) {
    entries.push(
      makeEntry({
        title: article.title,
        href: `/blog/${article.slug}/`,
        type: "Guide",
        keywords: [article.category, "blog", "guide"],
        body: [article.excerpt, ...article.keyTakeaways],
        context: `Blog · ${article.category}`,
        image: article.featuredImage,
      }),
    );
  }

  const pageBody = (doc: { metaDescription: string; h1: string }) => [doc.h1, doc.metaDescription];

  for (const doc of INFO_PAGE_DOCS) {
    if (HIDDEN_INFO_SLUGS.has(doc.slug)) continue;
    entries.push(
      makeEntry({
        title: doc.breadcrumbLabel || doc.h1,
        href: `/${doc.slug}/`,
        type: "Page",
        keywords: doc.aliases || [],
        body: pageBody(doc),
      }),
    );
  }

  for (const doc of Object.values(POLICY_DOCUMENTS)) {
    entries.push(
      makeEntry({
        title: doc.breadcrumbLabel || doc.h1,
        href: `/${doc.slug}/`,
        type: "Page",
        keywords: ["policy", ...(doc.aliases || [])],
        body: pageBody(doc),
      }),
    );
  }

  entries.push(
    makeEntry({ title: "All Products", href: "/products/", type: "Page", keywords: ["shop", "catalogue", "range", "boxes", "all"] }),
    makeEntry({ title: "Get a Quote", href: "/get-a-quote/", type: "Page", keywords: ["price", "pricing", "cost", "order", "quote", "buy"] }),
    makeEntry({ title: "Contact Us", href: "/contact-us/", type: "Page", keywords: ["phone", "email", "address", "support", "call", "melbourne", "greenvale"] }),
    makeEntry({ title: "About Us", href: "/about-us/", type: "Page", keywords: ["company", "team", "story", "who"] }),
    makeEntry({ title: "Blog", href: "/blog/", type: "Page", keywords: ["articles", "guides", "news"] }),
  );

  // De-duplicate by href (an info page may repeat a static page).
  const seen = new Set<string>();
  cachedIndex = entries.filter((entry) => {
    if (seen.has(entry.href)) return false;
    seen.add(entry.href);
    return true;
  });
  return cachedIndex;
}

/** Every distinct word in titles and keywords: used to correct typos. */
function getVocabulary(): string[] {
  if (cachedVocabulary) return cachedVocabulary;
  const words = new Set<string>();
  for (const entry of getSearchIndex()) {
    for (const word of `${entry.titleKey} ${entry.keywordKey}`.split(" ")) {
      if (word.length >= 3) words.add(word);
    }
  }
  cachedVocabulary = [...words];
  return cachedVocabulary;
}

/** Reduce simple plurals so "bags" finds "bag" and "boxes" finds "box". */
function stem(token: string): string {
  if (token.length > 4 && /(x|s|ch|sh)es$/.test(token)) return token.slice(0, -2);
  if (token.length > 3 && token.endsWith("ies")) return `${token.slice(0, -3)}y`;
  if (token.length > 3 && token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
  return token;
}

/** Edit distance counting a swap of two neighbouring letters as one typo. */
function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

/** Alternatives for one typed word: itself, synonyms and close spellings. */
function expandToken(token: string): { forms: string[]; fuzzy: boolean } {
  const forms = new Set<string>([token]);
  for (const synonym of SYNONYMS[token] || []) forms.add(stem(synonym));

  const vocabulary = getVocabulary();
  const known = vocabulary.some((word) => word.startsWith(token) || stem(word) === token);
  if (known || token.length < 4) return { forms: [...forms], fuzzy: false };

  const max = token.length >= 7 ? 2 : 1;
  let fuzzy = false;
  for (const word of vocabulary) {
    const candidate = stem(word);
    if (editDistance(token, candidate, max) <= max) {
      forms.add(candidate);
      fuzzy = true;
    }
  }
  return { forms: [...forms], fuzzy };
}

/** Score for one word in one field: whole-word / word-start beats mid-word. */
function fieldScore(field: string, form: string, weights: [number, number]): number {
  if (!field) return 0;
  const padded = ` ${field} `;
  if (padded.includes(` ${form}`)) return weights[0];
  if (form.length >= 4 && field.includes(form)) return weights[1];
  return 0;
}

function makeSnippet(body: string, forms: string[]): string | undefined {
  const lower = body.toLowerCase();
  let at = -1;
  for (const form of forms) {
    const index = lower.search(new RegExp(`\\b${form.replace(/[^a-z0-9]/g, "")}`));
    if (index >= 0 && (at < 0 || index < at)) at = index;
  }
  if (at < 0) return undefined;
  const start = at < 25 ? 0 : body.lastIndexOf(" ", at - 20) + 1;
  const end = Math.min(body.length, at + 120);
  const cut = body.slice(start, end).replace(/\s·\s/g, " · ").trim();
  return `${start > 0 ? "…" : ""}${cut}${end < body.length ? "…" : ""}`;
}

const TYPE_WEIGHT: Record<SearchResultType, number> = {
  Category: 3,
  Product: 2,
  Page: 1,
  Guide: 0,
};

const STOP_WORDS = new Set(["a", "an", "the", "for", "of", "and", "to", "in", "on", "with", "my", "i", "me", "do", "you", "custom", "want", "need", "buy", "get"]);

/**
 * Searches products, categories, guides and pages. Every word the visitor types is
 * matched against titles, keywords and page copy, with plural, synonym and typo
 * handling. Results that match every word rank first; if nothing matches every
 * word, the best partial matches are returned instead of an empty list.
 */
export function searchSite(query: string, limit = 8): SearchResult[] {
  const raw = normalise(query).split(" ").filter(Boolean);
  if (raw.length === 0) return [];
  const meaningful = raw.filter((token) => !STOP_WORDS.has(token));
  const tokens = (meaningful.length ? meaningful : raw).map(stem);
  const expanded = tokens.map(expandToken);
  const phrase = tokens.join(" ");

  const scored: { entry: SearchEntry; score: number; matched: number; bodyOnly: boolean; forms: string[] }[] = [];
  for (const entry of getSearchIndex()) {
    let score = 0;
    let matched = 0;
    let bodyOnly = true;
    const hitForms: string[] = [];

    for (const { forms, fuzzy } of expanded) {
      let best = 0;
      let bestForm = "";
      let inBody = false;
      for (const form of forms) {
        const exact = form === forms[0] ? 1 : fuzzy ? 0.8 : 0.7;
        const title = fieldScore(entry.titleKey, form, [12, 7]) * exact;
        const keyword = fieldScore(entry.keywordKey, form, [5, 3]) * exact;
        // Page copy only counts for the word as typed (or a synonym), not a guessed spelling.
        const body = fuzzy && form !== forms[0] && !(SYNONYMS[forms[0]] || []).some((syn) => stem(syn) === form)
          ? 0
          : fieldScore(entry.bodyKey, form, [2, 1]) * exact;
        const top = Math.max(title, keyword, body);
        if (top > best) {
          best = top;
          bestForm = form;
          inBody = title === 0 && keyword === 0;
        }
      }
      if (best > 0) {
        matched++;
        score += best;
        hitForms.push(bestForm);
        if (!inBody) bodyOnly = false;
      }
    }
    if (matched === 0) continue;

    if (matched === tokens.length) score += 20;
    const bareTitle = entry.titleKey.replace(/^custom /, "");
    if (bareTitle === phrase || entry.titleKey === phrase) score += 15;
    else if (bareTitle.startsWith(phrase)) score += 6;
    else if (entry.titleKey.includes(phrase) && tokens.length > 1) score += 4;

    // Prefer the closest title: fewer words that the query did not ask for.
    const extraWords = entry.titleKey
      .split(" ")
      .filter((word) => word !== "custom" && !hitForms.some((form) => word.startsWith(form))).length;
    score -= extraWords * 1.5;
    score += TYPE_WEIGHT[entry.type];

    scored.push({ entry, score, matched, bodyOnly, forms: hitForms });
  }

  const bestMatched = Math.max(0, ...scored.map((item) => item.matched));
  return scored
    .filter((item) => item.matched === bestMatched)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((item) => ({
      ...item.entry,
      snippet: item.bodyOnly ? makeSnippet(item.entry.body, item.forms) : undefined,
    }));
}
