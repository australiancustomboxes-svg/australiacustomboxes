import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { allProducts, type ProductItem } from "@/config/productsData";
import { getProductContentDoc } from "@/config/productContentData";
import { buildCategorySchema, serializeJsonLd } from "@/lib/seo/schema";

const PAGE_TITLE = "All Custom Packaging Products | Australian Custom Boxes";
const PAGE_DESCRIPTION =
  "Browse every custom packaging product in one place: mailer, food, bakery, candle, cosmetic, gift, retail and rigid boxes, folding cartons, paper bags and accessories. Made in Australia from 50 units.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/products/" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/products/",
    type: "website",
  },
};

interface CategoryGroup {
  slug: string;
  title: string;
  products: ProductItem[];
}

/** Groups products by category, keeping the catalogue order. */
function groupByCategory(products: ProductItem[]): CategoryGroup[] {
  const groups = new Map<string, CategoryGroup>();
  for (const product of products) {
    const group = groups.get(product.categorySlug) ?? {
      slug: product.categorySlug,
      title: product.categoryTitle,
      products: [],
    };
    group.products.push(product);
    groups.set(product.categorySlug, group);
  }
  return Array.from(groups.values());
}

const productName = (product: ProductItem) =>
  getProductContentDoc(product.slug)?.h1 || product.title;

function ProductCard({ product }: { product: ProductItem }) {
  const href = `/product/${product.slug}/`;
  const name = productName(product);

  return (
    <article className="group bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="relative w-full aspect-square bg-[#F7F8FA] overflow-hidden rounded-t-2xl">
          <Link href={href} className="block relative w-full h-full" tabIndex={-1} aria-hidden="true">
            <Image
              src={product.image}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
        </div>

        <div className="p-4 pt-3.5 pb-2">
          <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#64748B] mb-2">
            <span>
              From{" "}
              <strong className="font-bold text-[#041F49]">
                {product.minQty.replace(/^From\s+/i, "")}
              </strong>
            </span>
            <span>
              From <strong className="font-bold text-[#041F49]">{product.startingPrice}</strong>/unit
            </span>
          </div>

          <h3 className="text-[16px] sm:text-[17px] font-bold text-[#041F49] group-hover:text-[#986400] transition-colors line-clamp-2 mb-1 tracking-tight leading-snug">
            <Link href={href}>{name}</Link>
          </h3>

          <p className="text-[12px] text-[#64748B] font-light leading-snug line-clamp-2 mb-3">
            {product.description}
          </p>
        </div>
      </div>

      <div className="p-4 pt-1 pb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-[#EAA928]" aria-hidden="true">★</span>
          <span className="font-bold text-[#041F49] text-[12px]">{product.rating}</span>
          <span className="sr-only">out of 5</span>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 justify-center bg-[#0D2653] text-white hover:bg-[#F2B329] hover:text-[#041F49] text-[12px] font-bold px-4 py-2 rounded-full shadow-sm transition-colors whitespace-nowrap"
          aria-label={`Customise ${name}`}
        >
          <span>Customise Now</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function AllProductsPage() {
  const groups = groupByCategory(allProducts);
  const schema = buildCategorySchema({
    slug: "products",
    name: "All Custom Packaging Products",
    description: PAGE_DESCRIPTION,
    products: allProducts,
    listName: "All custom packaging products",
    getProductName: productName,
  });

  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="w-full bg-[#041F49] text-white pt-8 pb-12 sm:pt-10 sm:pb-16">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-[#C5D0E8] mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">All Products</span>
          </nav>

          <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[2.765px] text-[#F2B329]">
            <span className="inline-block w-[7px] h-[7px] rotate-45 bg-[#F2B329]" aria-hidden="true" />
            Full range · {allProducts.length} products
          </p>
          <h1
            className="mt-3 text-[34px] sm:text-[44px] lg:text-[52px] font-extrabold leading-[1.12] tracking-[-1.5px] max-w-[820px]"
            style={{ fontFamily: "var(--font-archivo), sans-serif" }}
          >
            All custom packaging products
          </h1>
          <p className="mt-4 max-w-[680px] text-[15px] sm:text-[16px] leading-[1.55] text-[#C5D0E8]">
            Every box, bag and accessory we make, in one place. Choose a style, then customise the size,
            material, print and finish. Made in Australia from 50 units.
          </p>

          {/* Category jump links */}
          <ul className="mt-7 flex flex-wrap gap-2">
            {groups.map((group) => (
              <li key={group.slug}>
                <a
                  href={`#${group.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:bg-white hover:text-[#041F49] transition-colors"
                >
                  {group.title}
                  <span className="text-[11px] text-[#F2B329]">({group.products.length})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Category sections */}
      <div className="site-container py-12 sm:py-16 space-y-14 sm:space-y-20">
        {groups.map((group) => (
          <section
            key={group.slug}
            id={group.slug}
            aria-labelledby={`${group.slug}-heading`}
            className="scroll-mt-28"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6 border-b border-[#E5EBF5] pb-4">
              <h2
                id={`${group.slug}-heading`}
                className="text-[24px] sm:text-[30px] font-bold tracking-tight text-[#041F49]"
              >
                {group.title}
                <span className="ml-2 text-[14px] font-medium text-[#64748B]">
                  {group.products.length} {group.products.length === 1 ? "style" : "styles"}
                </span>
              </h2>
              <Link
                href={`/${group.slug}/`}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#041F49] underline underline-offset-4 decoration-[#F2B329] hover:text-[#986400]"
              >
                View all {group.title.toLowerCase()}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {group.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Quote CTA */}
      <section className="w-full bg-[#F8F3E9]">
        <div className="site-container py-12 sm:py-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-[#041F49]">
              Not sure which box suits your product?
            </h2>
            <p className="mt-2 text-[14px] text-[#52627A] max-w-[560px]">
              Tell us what you&apos;re packing and we&apos;ll recommend a style, material and size.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/get-a-quote/"
              className="inline-flex items-center gap-2 rounded-full bg-[#F2B329] px-6 py-3 text-[14px] font-semibold text-[#041F49] hover:bg-[#e5a51b] transition-colors"
            >
              Get a Free Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/samples/"
              className="inline-flex items-center rounded-full px-6 py-3 text-[14px] font-semibold text-[#041F49] ring-[1.5px] ring-inset ring-[#041F49] hover:bg-[#041F49]/5 transition-colors"
            >
              Request a Sample
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    </div>
  );
}
