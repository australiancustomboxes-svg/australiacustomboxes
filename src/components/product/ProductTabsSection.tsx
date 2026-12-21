"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { ProductItem } from "@/config/productsData";
import type { ProductContentDoc } from "@/config/productContentData";
import LinkedText from "@/components/shared/LinkedText";

export type ProductTabKey =
  | "overview"
  | "specifications"
  | "materials"
  | "how-it-works"
  | "industries"
  | "description"
  | "reviews"
  | "faq";

interface ProductTabsSectionProps {
  product: ProductItem;
  contentDoc?: ProductContentDoc;
}

const TABS: { key: ProductTabKey; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "specifications", label: "Specifications" },
  { key: "description", label: "Description" },
  { key: "materials", label: "Materials" },
  { key: "reviews", label: "Reviews" },
  { key: "how-it-works", label: "How it works" },
  { key: "faq", label: "FAQ" },
];

function getProductSpecRows(product: ProductItem, contentDoc?: ProductContentDoc) {
  const isFood = product.categorySlug.includes("food") || product.categorySlug.includes("bakery");
  const isMailer = product.categorySlug.includes("mailer");

  const defaultSpecRows = [
    {
      label: "BOARD",
      value: isFood
        ? `${product.material} · 300–400 GSM food-grade stock (no added PFAS)`
        : isMailer
        ? `${product.material} · E-Flute (~1.6mm) & B-Flute (~3mm)`
        : `${product.material}`,
    },
    {
      label: "WRAP PAPER",
      value: isFood
        ? "Greaseproof unbleached kraft, food-safe bleached SBS (no added PFAS)"
        : "SBS C1S & C2S, natural kraft, textured, black kraft",
    },
    {
      label: "STRUCTURE",
      value:
        product.tags.length > 0
          ? `${product.tags.join(", ")} · Custom die-cut construction`
          : "Custom sized to the millimetre around your product",
    },
    {
      label: "PRINTING",
      value: "CMYK & Pantone (PMS) · Offset for bulk, digital for small runs, flexo available",
    },
    {
      label: "FINISHES",
      value:
        "Matte, gloss or soft-touch lamination · Spot UV · Foil in gold, silver or rose gold · Embossing",
    },
    {
      label: "INSERTS",
      value: isFood
        ? "Dividers, greaseproof liners, compartment trays, optional steam vents"
        : "Die-cut cardstock inserts, corrugated cradles & multi-item dividers",
    },
    {
      label: "MINIMUM ORDER",
      value: `${product.minQty} — Ask for prices at two or three quantities`,
    },
    {
      label: "TURNAROUND",
      value: `${product.leadTime} after proof approval, delivered Australia-wide`,
    },
    {
      label: "FREE SERVICES",
      value: "Free dieline, free digital proof & free printed sample (you pay sample shipping only)",
    },
  ];

  return contentDoc?.specRows?.length ? contentDoc.specRows : defaultSpecRows;
}

export function ProductSpecificationsSection({
  product,
  contentDoc,
}: Pick<ProductTabsSectionProps, "product" | "contentDoc">) {
  const specRows = getProductSpecRows(product, contentDoc);

  return (
    <section
      id="specifications"
      aria-labelledby="product-specification-sheet-heading"
      className="w-full scroll-mt-24 bg-white pt-2 pb-8 sm:pt-3 sm:pb-10 lg:pt-4 lg:pb-12"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div className="mx-auto max-w-[900px] rounded-[28px] bg-[#041F49] px-6 py-7 text-white sm:px-10 sm:py-9 lg:px-14 lg:py-10">
          <div className="mx-auto max-w-[700px]">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F2B329]" aria-hidden="true" />
              <span className="text-[9.5px] font-bold uppercase tracking-[2px] text-white/75">
                SPECIFICATIONS
              </span>
            </div>

            <h2
              id="product-specification-sheet-heading"
              className="mb-6 text-[30px] leading-[1.05] tracking-[-0.02em] sm:text-[38px]"
              style={{ fontWeight: 300 }}
            >
              <span>Made to </span>
              <span className="text-[#F2B329] italic">your</span>
              <br />
              <span className="text-[#F2B329] italic">spec sheet.</span>
            </h2>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1.5 py-2.5 sm:grid-cols-12 sm:gap-6 sm:py-3"
                >
                  <div className="text-[9.5px] font-bold uppercase tracking-[1.8px] text-[#F2B329] sm:col-span-3">
                    {row.label}
                  </div>
                  <div className="text-[12px] leading-[1.5] text-white/90 sm:col-span-9 sm:text-[13px]">
                    <LinkedText text={row.value} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const TAB_TARGETS: Record<ProductTabKey, string> = {
  overview: "product-details",
  specifications: "specifications",
  description: "description",
  materials: "materials",
  reviews: "reviews",
  "how-it-works": "how-it-works",
  faq: "faq",
  industries: "product-details",
};

/** Pixels covered at the top of the viewport: sticky header (mobile) + tabs bar. */
function getStickyOffset(bar: HTMLElement | null) {
  if (!bar) return 0;
  return (parseFloat(window.getComputedStyle(bar).top) || 0) + bar.offsetHeight;
}

interface ProductTabsBarProps {
  activeTab: ProductTabKey;
  onTabChange: (tab: ProductTabKey) => void;
}

/**
 * Sticky product tabs bar. Rendered by ProductDetailView in a wrapper that also
 * holds every tab's section, so it stays pinned while the visitor reads them and
 * highlights the section currently on screen.
 */
export function ProductTabsBar({ activeTab, onTabChange }: ProductTabsBarProps) {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = getStickyOffset(barRef.current) + 12;
      let current: ProductTabKey = "overview";
      for (const tab of TABS) {
        const el = document.getElementById(TAB_TARGETS[tab.key]);
        if (el && el.getBoundingClientRect().top <= line) current = tab.key;
      }
      onTabChange(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [onTabChange]);

  return (
    <div
      ref={barRef}
      className="w-full border-t border-b border-[#E5EBF5] bg-white sticky top-[56px] sm:top-[64px] lg:top-0 z-30"
    >
      <div className="site-container h-auto min-h-[58px] py-2.5 flex items-center">
        <nav
          aria-label="Product information"
          className="flex items-center gap-5 sm:gap-6 xl:gap-7 overflow-x-auto scrollbar-none pb-1 lg:pb-0"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  onTabChange(tab.key);
                  const target = document.getElementById(TAB_TARGETS[tab.key]);
                  if (target) {
                    window.scrollTo({
                      top:
                        target.getBoundingClientRect().top +
                        window.scrollY -
                        getStickyOffset(barRef.current),
                      behavior: "smooth",
                    });
                  }
                }}
                className={`relative py-2 text-[12.5px] sm:text-[13px] whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  isActive
                    ? "font-bold text-[#041F49]"
                    : "font-medium text-[#334155] hover:text-[#041F49]"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F2B329] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default function ProductTabsSection({
  product,
  contentDoc,
}: ProductTabsSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [contentTab] = useState<ProductTabKey>("overview");
  const shortProductName = product.title.replace(/^Custom\s+/i, "");
  const specRows = getProductSpecRows(product, contentDoc);

  return (
    <section
      id="product-details"
      className="w-full bg-white select-none"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      {/* ════════════════════════════════════════════════════════════════
          2. OVERVIEW SECTION (LIGHT FIGMA LAYOUT) OR WHITE TAB CARD
         ════════════════════════════════════════════════════════════════ */}
      {contentTab === "overview" ? (
        <div className="w-full bg-[#F7F8FA] py-8 sm:py-10 lg:py-11 border-b border-gray-100">
          <div className="site-container">
            {/* Top 2-Column Overview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left Column: Eyebrow, Heading, 2 Paragraphs, Yellow CTA */}
              <div className="lg:col-span-6">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                    OVERVIEW
                  </span>
                </div>

                {(() => {
                  const base = shortProductName.toLowerCase();
                  const words = base.split(/\s+/);
                  const splitAt = Math.max(1, words.length - 2);
                  const normalPart = words.slice(0, splitAt).join(" ");
                  const italicPart = words.slice(splitAt).join(" ");
                  return (
                    <h2
                      className="text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.08] tracking-[-0.025em] text-[#041F49]"
                      style={{ fontWeight: 300 }}
                    >
                      <span>What are {normalPart} </span>
                      <span
                        className="text-[#F2B329] italic"
                        style={{ fontFamily: "Georgia, serif" }}
                      >
                        {italicPart}?
                      </span>
                    </h2>
                  );
                })()}

                <div className="mt-3.5 space-y-2.5 text-[13px] sm:text-[13.5px] text-[#334155] font-light leading-[1.6] max-w-[500px]">
                  <p>
                    <LinkedText
                      text={
                        contentDoc?.descriptionTabParagraphs?.[0] ||
                        contentDoc?.shortDescription ||
                        product.description
                      }
                    />
                  </p>
                  <p>
                    <LinkedText
                      text={
                        contentDoc?.descriptionTabParagraphs?.[1] ||
                        `Custom sized around your actual item in ${product.material.toLowerCase()}, available from ${product.minQty.toLowerCase()} with free dieline, digital proof, and printed sample (sample shipping only).`
                      }
                    />
                  </p>
                </div>

                <div className="mt-5">
                  <a
                    href="#pdp-quote-form"
                    className="group inline-flex items-center gap-3.5 bg-[#F2B329] hover:bg-[#e3a51f] text-[#041F49] text-[12px] font-bold pl-5 pr-1.5 py-1.5 rounded-full shadow-sm transition-all active:scale-95"
                  >
                    <span>Configure Your Box</span>
                    <span className="w-7 h-7 rounded-full bg-[#041F49] text-[#F2B329] flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.3]" />
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Column: Aspect-Square Studio Image (zero crop on top-left logo) + Bottom-Left White Label */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[390px] aspect-square overflow-hidden bg-[#EAE6DF] shadow-sm">
                  <Image
                    src={product.gallery[1] || product.image}
                    alt={`${product.title} overview showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 390px"
                    className="object-cover object-center"
                  />
                  <div className="absolute bottom-0 left-0 bg-white px-3.5 py-2 text-[9px] font-bold uppercase tracking-[1.7px] text-[#041F49]">
                    {product.id.toUpperCase()} · {(product.tags[0] || product.material).toUpperCase()}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 5-Column Numbered Highlights Strip (01–05) */}
            {(() => {
              const fallbackPillars = [
                {
                  title: `Low ${product.minQty} MOQ`,
                  desc: "Order from 50 units per design to test sizing before scaling up.",
                },
                {
                  title: product.material,
                  desc: "Matched to product weight for protection and crisp print clarity.",
                },
                {
                  title: "Millimetre Fit",
                  desc: "Custom-cut around your exact product with inserts sized to hold still.",
                },
                {
                  title: "Free Dieline & Proof",
                  desc: "Check your 2D template, digital proof, and printed sample first.",
                },
                {
                  title: product.leadTime,
                  desc: "Australian production after proof approval with Australia-wide delivery.",
                },
              ];

              const parsedPillars = (contentDoc?.heroHighlights || [])
                .slice(0, 5)
                .map((h) => {
                  const dotIdx = h.indexOf(".");
                  if (dotIdx > 0 && dotIdx < 48) {
                    return {
                      title: h.slice(0, dotIdx).trim(),
                      desc: h.slice(dotIdx + 1).trim(),
                    };
                  }
                  const words = h.split(/\s+/);
                  return {
                    title: words.slice(0, 3).join(" "),
                    desc: h,
                  };
                });

              const fivePillars = [...parsedPillars, ...fallbackPillars].slice(0, 5);

              return (
                <div className="mt-8 sm:mt-10 pt-5 border-t border-[#041F49]/25">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-gray-200/80">
                    {fivePillars.map((item, idx) => (
                      <div
                        key={`${item.title}-${idx}`}
                        className={`py-3 lg:py-0.5 ${
                          idx === 0 ? "lg:pr-4" : idx === 4 ? "lg:pl-4" : "lg:px-4"
                        }`}
                      >
                        <div className="text-[22px] sm:text-[25px] font-light text-[#986400] tracking-tight leading-none mb-1.5">
                          {String(idx + 1).padStart(2, "0")}
                        </div>
                        <h3 className="text-[11.5px] sm:text-[12px] font-bold text-[#041F49] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-[11px] sm:text-[11.5px] text-[#556987] font-light leading-[1.45]">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      ) : (
        <div className="site-container pt-6 pb-2 sm:pt-8 sm:pb-3 lg:pt-10 lg:pb-4">
          <div className="w-full rounded-[28px] sm:rounded-[40px] lg:rounded-[48px] border border-[#E5EBF5] bg-white text-[#041F49] px-6 sm:px-12 lg:px-20 py-8 sm:py-10 lg:py-12 shadow-[0_8px_32px_-12px_rgba(4,31,73,0.12)]">
            <div className="max-w-[760px] mx-auto">
              {/* TAB 1: SPECIFICATIONS (Default Figma View: "Made to your spec sheet.") */}
              {contentTab === "specifications" && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                    <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                      SPECIFICATIONS
                    </span>
                  </div>

                  <h2
                    className="text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.02em] mb-6 sm:mb-8"
                    style={{ fontWeight: 300 }}
                  >
                    <span className="text-[#041F49]">Made to </span>
                    <span className="text-[#F2B329] italic">your</span>
                    <br />
                    <span className="text-[#F2B329] italic">spec sheet.</span>
                  </h2>

                  <div className="divide-y divide-[#E5EBF5] border-b border-[#E5EBF5]">
                    {specRows.map((row) => (
                      <div
                        key={row.label}
                        className="py-2.5 sm:py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
                      >
                        <div className="sm:col-span-4 text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[1.8px] text-[#F2B329]">
                          {row.label}
                        </div>
                        <div
                          className="sm:col-span-8 text-[12.5px] sm:text-[13.5px] text-[#334155] leading-[1.55]"
                          style={{ fontWeight: 300 }}
                        >
                          <LinkedText text={row.value} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* TAB 3: MATERIALS */}
            {contentTab === "materials" && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                    MATERIALS &amp; BOARD STOCK
                  </span>
                </div>

                <h2
                  className="text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.02em] mb-6"
                  style={{ fontWeight: 300 }}
                >
                  <span className="text-[#041F49]">Strength meets </span>
                  <span className="text-[#F2B329] italic">sustainability.</span>
                </h2>

                <div className="divide-y divide-[#E5EBF5] border-t border-b border-[#E5EBF5]">
                  {[
                    {
                      name: "E-Flute & B-Flute Corrugated",
                      desc: "Lightweight yet crush-resistant 1.5mm to 3.0mm fluted board built for Australia Post shipping and heavy retail kits.",
                    },
                    {
                      name: "Bleached White SBS Paperboard",
                      desc: "Smooth 300–400 GSM bleached white paperboard delivering crisp photography, Pantone accuracy, and foil embellishments.",
                    },
                    {
                      name: "Natural Unbleached Kraft",
                      desc: "100% recyclable earthy kraft board with food-safe, PFAS-free barrier options for organic and takeaway packaging.",
                    },
                    {
                      name: "Rigid Greyboard (1200–2000 GSM)",
                      desc: "Non-bending presentation board wrapped in textured art paper for keepsake unboxing experiences.",
                    },
                  ].map((mat) => (
                    <div key={mat.name} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                      <div className="sm:col-span-4 text-[12px] font-bold uppercase tracking-wider text-[#F2B329]">
                        {mat.name}
                      </div>
                      <div className="sm:col-span-8 text-[13.5px] text-[#556987] font-light leading-relaxed">
                        {mat.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: HOW IT WORKS */}
            {contentTab === "how-it-works" && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                    HOW IT WORKS
                  </span>
                </div>

                <h2
                  className="text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.02em] mb-6"
                  style={{ fontWeight: 300 }}
                >
                  <span className="text-[#041F49]">From idea to </span>
                  <span className="text-[#F2B329] italic">doorstep.</span>
                </h2>

                <div className="divide-y divide-[#E5EBF5] border-t border-b border-[#E5EBF5]">
                  {[
                    {
                      step: "01 / REQUEST QUOTE",
                      text: "Share your box style, approximate dimensions, and quantity in the quote form above. Receive tailored pricing within 2 working hours.",
                    },
                    {
                      step: "02 / DIELINE & DESIGN",
                      text: "Our structural engineers supply a custom millimeter dieline template and prepare your artwork with complimentary design support.",
                    },
                    {
                      step: "03 / 3D DIGITAL PROOF",
                      text: "Review and approve an interactive 3D mockup and flat prepress proof before any printing plates or cutting dies move forward.",
                    },
                    {
                      step: "04 / PRINT & FREE DELIVERY",
                      text: "Produced in 6–8 business days after proof approval and delivered across Sydney, Melbourne, Brisbane, Perth, and regional Australia.",
                    },
                  ].map((s) => (
                    <div key={s.step} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                      <div className="sm:col-span-4 text-[10.5px] font-bold uppercase tracking-[1.8px] text-[#F2B329]">
                        {s.step}
                      </div>
                      <div className="sm:col-span-8 text-[13.5px] text-[#556987] font-light leading-relaxed">
                        {s.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: INDUSTRIES */}
            {contentTab === "industries" && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                    INDUSTRIES
                  </span>
                </div>

                <h2
                  className="text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.02em] mb-6"
                  style={{ fontWeight: 300 }}
                >
                  <span className="text-[#041F49]">Tailored for </span>
                  <span className="text-[#F2B329] italic">how you sell.</span>
                </h2>

                <p className="text-[14px] text-[#556987] font-light mb-6 leading-relaxed">
                  {product.title} are engineered across Australian retail, hospitality, e-commerce, and gifting workflows:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.industry.map((ind) => (
                    <div
                      key={ind}
                      className="p-4 rounded-2xl bg-[#F7F8FA] border border-[#E5EBF5]"
                    >
                      <div className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#F2B329] mb-1.5">
                        INDUSTRY FIT
                      </div>
                      <h3 className="text-[16px] font-bold text-[#041F49] mb-1">{ind}</h3>
                      <p className="text-[12.5px] text-[#556987] font-light leading-relaxed">
                        Custom inserts, barrier stocks, and scuff-resistant finishes built for {ind.toLowerCase()} standards.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: DESCRIPTION */}
            {contentTab === "description" && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                    PRODUCT DESCRIPTION
                  </span>
                </div>

                <h2
                  className="text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.02em] mb-6"
                  style={{ fontWeight: 300 }}
                >
                  <span className="text-[#041F49]">Every detail, </span>
                  <span className="text-[#F2B329] italic">considered.</span>
                </h2>

                <div className="space-y-4 text-[14px] sm:text-[15px] text-[#556987] font-light leading-[1.75]">
                  {contentDoc?.descriptionTabParagraphs && contentDoc.descriptionTabParagraphs.length > 0 ? (
                    contentDoc.descriptionTabParagraphs.map((para, idx) => (
                      <p key={idx}><LinkedText text={para} /></p>
                    ))
                  ) : (
                    <>
                      <p>
                        The <strong className="text-[#041F49] font-semibold">{product.title}</strong> combines durable structural engineering with tactile print finishes designed to elevate unboxing across Australian retail and courier delivery.
                      </p>
                      <p>
                        Produced using <strong className="text-[#041F49] font-semibold">{product.material}</strong>, each unit features precision creasing for effortless folding and crisp corner alignment.
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* TAB 7: REVIEWS */}
            {contentTab === "reviews" && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                    CUSTOMER REVIEWS
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                  <h2
                    className="text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.02em]"
                    style={{ fontWeight: 300 }}
                  >
                    <span className="text-[#041F49]">Trusted by </span>
                    <span className="text-[#F2B329] italic">Aussie brands.</span>
                  </h2>

                  <div className="flex items-center gap-2 bg-[#F4F7FB] px-4 py-2 rounded-full">
                    <div className="flex items-center text-[#F2B329]">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#F2B329]" />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-[#041F49]">{product.rating.toFixed(1)}</span>
                    <span className="text-xs text-[#556987]">({product.reviewsCount} reviews)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      author: "Claire M. — Melbourne, VIC",
                      quote: `Print colour consistency on our ${shortProductName.toLowerCase()} was spot on. Having a 3D mockup before paying made ordering effortless.`,
                    },
                    {
                      author: "Daniel K. — Sydney, NSW",
                      quote: "Fast turnaround and crisp board creases. Arrived flat-packed in 9 business days with zero shipping charges.",
                    },
                  ].map((rev) => (
                    <div
                      key={rev.author}
                      className="p-4 rounded-2xl bg-[#F7F8FA] border border-[#E5EBF5]"
                    >
                      <div className="text-[#F2B329] text-xs mb-2">★★★★★</div>
                      <p className="text-[13px] text-[#556987] font-light leading-relaxed mb-3">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                      <div className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                        {rev.author}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 8: FAQ */}
            {contentTab === "faq" && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                    FREQUENTLY ASKED QUESTIONS
                  </span>
                </div>

                <h2
                  className="text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.02em] mb-6"
                  style={{ fontWeight: 300 }}
                >
                  <span className="text-[#041F49]">Before you </span>
                  <span className="text-[#F2B329] italic">order.</span>
                </h2>

                <div className="divide-y divide-[#E5EBF5] border-t border-b border-[#E5EBF5]">
                  {(contentDoc?.faqs && contentDoc.faqs.length > 0
                    ? contentDoc.faqs.map((f) => ({ q: f.question, a: f.answer }))
                    : [
                        {
                          q: `What is the minimum order quantity for ${product.title}?`,
                          a: `You can start from ${product.minQty.toLowerCase()} to test sizing and print quality, or scale straight into wholesale tiers for lower per-unit pricing.`,
                        },
                        {
                          q: "Do you provide a custom dieline and 3D proof?",
                          a: "Yes — every order includes a complimentary millimeter-accurate vector dieline and a free digital proof before production begins.",
                        },
                        {
                          q: "How long does production and shipping take across Australia?",
                          a: "Standard production takes 6–8 business days after final proof approval, with Australia-wide courier delivery on top.",
                        },
                      ]
                  ).map((item, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={item.q} className="py-3">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <span className="text-[14px] sm:text-[15px] font-semibold text-[#041F49]">
                            {item.q}
                          </span>
                          <span className="w-7 h-7 rounded-full border border-[#CBD5E1] flex items-center justify-center text-[#986400] shrink-0 text-sm">
                            {isOpen ? "−" : "+"}
                          </span>
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 text-[13px] text-[#556987] font-light leading-relaxed pr-8">
                            {item.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
