"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface ProductTypeItem {
  id: string;
  badge: string;
  image: string;
  imageFit?: "contain" | "cover";
  moq: string;
  leadTime: string;
  title: string;
  description: string;
  tags: string[];
  footerNote: string;
  href: string;
}

export const productTypesData: ProductTypeItem[] = [
  {
    id: "mailer-boxes",
    badge: "Best for E-commerce",
    image: "/images/products/mailer-boxes.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Mailer Boxes",
    description: "Tuck-front corrugated mailers that post safely and open like a gift.",
    tags: ["Full Colour", "Kraft", "With Inserts"],
    footerNote: "Free 3D mockup",
    href: "/custom-mailer-boxes",
  },
  {
    id: "gable-boxes",
    badge: "Best for Takeaway",
    image: "/images/products/gable-boxes.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Gable Boxes",
    description: "Paperboard carry boxes with a built-in handle for meals and treats.",
    tags: ["Built-in Handle", "Food-Grade Board", "Kraft or White"],
    footerNote: "Free 3D mockup",
    href: "/product/custom-gable-boxes",
  },
  {
    id: "donut-box",
    badge: "Best for Bakeries",
    image: "/images/products/donut-box.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Donut Boxes",
    description: "Food-grade donut boxes with a window that shows off every glaze.",
    tags: ["Window Option", "Food-Grade Board", "6 or 12 Inserts"],
    footerNote: "Free 3D mockup",
    href: "/product/custom-donut-boxes",
  },
  {
    id: "display-boxes-granola",
    badge: "Best for Retail Counters",
    image: "/images/products/granola-display-box.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Display Boxes",
    description: "Counter-ready display boxes that put your product right at checkout.",
    tags: ["Tear-Away Lid", "Header Card", "Full Colour"],
    footerNote: "Free 3D mockup",
    href: "/product/custom-display-boxes",
  },
  {
    id: "cookie-box",
    badge: "Best for Gifting Treats",
    image: "/images/products/cookie-box.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Cookie Boxes",
    description: "Food-grade paperboard boxes that keep cookies fresh, whole and gift-ready.",
    tags: ["Food-Grade Board", "Window Option", "Custom Inserts"],
    footerNote: "Free 3D mockup",
    href: "/product/custom-cookie-boxes",
  },
  {
    id: "bakery-packaging",
    badge: "Best for Cakes & Pastries",
    image: "/images/products/bakery-boxes.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Bakery Boxes",
    description: "Cake, cupcake and pastry boxes with clear view windows and inserts.",
    tags: ["Clear Window", "Cupcake Inserts", "Kraft or White"],
    footerNote: "Free 3D mockup",
    href: "/custom-bakery-boxes",
  },
  {
    id: "candle-boxes",
    badge: "Best for Candle Makers",
    image: "/images/products/candle-boxes.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Candle Boxes",
    description: "Snug-fit boxes and inserts that protect glass jars and pillar candles.",
    tags: ["Jar Inserts", "Carton or Rigid", "Foil Stamping"],
    footerNote: "Free 3D mockup",
    href: "/custom-candle-boxes",
  },
  {
    id: "fries-box",
    badge: "Best for Fast Food",
    image: "/images/products/fries-box.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Fries Boxes",
    description: "Grease-resistant fry scoops that hold their shape from fryer to table.",
    tags: ["Grease-Resistant", "No Added PFAS", "Kraft or White"],
    footerNote: "Free 3D mockup",
    href: "/product/custom-french-fry-boxes",
  },
  {
    id: "lipstick-box",
    badge: "Best for Cosmetics",
    image: "/images/products/lipstick-box.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Lipstick Boxes",
    description: "Slim tuck-end cartons sized to hold a single lipstick tube.",
    tags: ["Foil Stamping", "Spot UV", "Ingredient Panel"],
    footerNote: "Free 3D mockup",
    href: "/product/custom-lipstick-boxes",
  },
  {
    id: "rigid-boxes",
    badge: "Best for Luxury",
    image: "/images/products/rigid-boxes/Custom Magnetic Closure Boxes/Magnetic Closure Boxes.webp",
    imageFit: "cover",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Rigid Boxes",
    description: "Wrapped greyboard boxes for jewellery, watches and luxury gift sets.",
    tags: ["Magnetic Lid", "Drawer Style", "Foil Stamping"],
    footerNote: "Free 3D mockup",
    href: "/custom-rigid-boxes",
  },
  {
    id: "paper-bags",
    badge: "Best for Retail Shops",
    image: "/images/products/paper-bags.webp",
    moq: "From 50 bags",
    leadTime: "6–8 business days",
    title: "Custom Paper Bags",
    description: "Printed kraft and art paper bags with twisted, flat or rope handles.",
    tags: ["Twisted Handle", "Rope Handle", "Kraft or White"],
    footerNote: "Free 3D mockup",
    href: "/custom-paper-bags",
  },
  {
    id: "popcorn-boxes",
    badge: "Best for Cinemas & Events",
    image: "/images/products/popcorn-box.webp",
    moq: "From 50 boxes",
    leadTime: "6–8 business days",
    title: "Custom Popcorn Boxes",
    description: "Sturdy printed popcorn boxes for cinemas, events and concession stands.",
    tags: ["Food-Grade Board", "Grease-Resistant", "Full Colour"],
    footerNote: "Free 3D mockup",
    href: "/product/custom-popcorn-boxes",
  },
];

/**
 * ProductTypesSection
 * "Custom box types for every product"
 * Positioned directly below the Benefits Section in page.tsx
 * - Fully responsive: 3-column desktop (lg), 2-column tablet (md), 1-column mobile
 * - High-resolution photographic cards
 * - Interactive "Customise Now ->" pill buttons and product attribute chips
 * - Bottom conversion footer with link to /products
 */
export const ProductTypesSection: React.FC = () => {
  return (
    <section
      id="product-types"
      aria-labelledby="product-types-heading"
      className="w-full bg-[#F8FAFD] py-10 sm:py-14 lg:py-16 border-b border-[#E2E8F0] shadow-[0_6px_24px_-6px_rgba(4,31,73,0.05)] relative z-10"
    >
      <div className="site-container">
        {/* 
          1. Section Header:
          Main Title + Subtitle Description
        */}
        <div className="max-w-[880px] mb-8 sm:mb-12">
          <h2
            id="product-types-heading"
            className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold text-[#082E63] tracking-[-1px] leading-[1.14] mb-3 sm:mb-4"
            style={{
              fontFamily: "var(--font-archivo), 'Archivo', sans-serif",
              fontWeight: 800,
            }}
          >
            Custom packaging boxes for every product
          </h2>
          <p
            className="text-[14px] sm:text-[15px] lg:text-[15.5px] text-[#082E63]/75 leading-[1.58] font-normal"
            style={{
              fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
            }}
          >
            Choose a box style built for your product. We size it to the millimetre, print it with your logo and deliver it free Australia-wide. Every style starts from 50 boxes, comes with a free 3D mockup and is produced in 6–8 business days after you approve your design.
          </p>
        </div>

        {/* 
          2. Product Cards Grid:
          Desktop: 3 columns | Tablet: 2 columns | Mobile: 1 column
        */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[22px] mt-7">
          {productTypesData.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-[18px] border border-[#E5EBF5] bg-white p-4 sm:p-5 text-[#041F49] shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="relative -mt-1 -mx-1 mb-3.5 aspect-square overflow-hidden rounded-2xl bg-[#F6F4F0]">
                <Link
                  href={item.href}
                  aria-label={`View ${item.title}`}
                  className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#041F49]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full ${
                      item.imageFit === "cover" ? "object-cover" : "object-contain"
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
              </div>

              <span className="inline-flex w-fit rounded-full bg-[#F2B329] px-2.5 py-1 font-[var(--font-libre-franklin)] text-[10px] font-bold uppercase tracking-[0.08em] text-[#041F49]">
                {item.badge}
              </span>

              <div className="mb-1 mt-2 flex items-center justify-between gap-2 text-[11px] text-[#041F49]/70">
                <span>{item.moq}</span>
                <span className="whitespace-nowrap">{item.leadTime}</span>
              </div>

              <h3
                className="mb-2 text-[18px] font-bold leading-tight text-[#082E63]"
                style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
              >
                {item.title}
              </h3>

              <p className="mb-3 text-[13px] leading-[1.5] text-[#082E63]/75">
                {item.description}
              </p>

              <ul className="mb-2 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[#E5EBF5] bg-[#F8FAFD] px-2.5 py-1 text-[10px] text-[#041F49]/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-[11px] text-[#041F49]/70">
                <span className="whitespace-nowrap">{item.footerNote}</span>
                <Link
                  href={item.href}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#041F49] px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#082E63]"
                >
                  <span>Customise Now</span>
                  <ArrowRight className="h-3 w-3 stroke-[2.5]" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* 
          3. Section Bottom Navigation Bar:
          "Find the right structure..." + "Explore all custom boxes ->"
        */}
        <div className="mt-8 sm:mt-12 pt-6 border-t border-[#E5EBF5] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p
            className="text-[13.5px] sm:text-[14.5px] text-[#082E63]/80 font-normal"
            style={{
              fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
            }}
          >
            Find the right structure, material and finish for your brand.
          </p>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-[14px] sm:text-[15px] font-bold text-[#082E63] hover:text-[#F2B329] transition-colors underline underline-offset-4 decoration-2 decoration-[#082E63]/30 hover:decoration-[#F2B329]"
            style={{
              fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
            }}
          >
            <span>Explore All Custom Packaging Solutions</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductTypesSection;

