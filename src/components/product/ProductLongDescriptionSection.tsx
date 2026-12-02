"use client";

import React, { useRef, useState } from "react";
import { ProductItem, ProductDescriptionSection } from "@/config/productsData";
import type { ProductContentDoc } from "@/config/productContentData";

interface ProductLongDescriptionSectionProps {
  product: ProductItem;
  contentDoc?: ProductContentDoc;
}

/**
 * Generates sensible multi-section product copy whenever a product does not
 * yet have explicit longDescriptionSections loaded from content files.
 */
function buildFallbackSections(product: ProductItem): ProductDescriptionSection[] {
  const lowerTitle = product.title.toLowerCase();
  const words = lowerTitle.replace(/^custom\s+/i, "").split(/\s+/);
  const splitIdx = Math.max(1, Math.floor(words.length / 2));
  const firstHalf = words.slice(0, splitIdx).join(" ");
  const secondHalf = words.slice(splitIdx).join(" ");

  return [
    {
      headingNormal: `What are ${firstHalf}`,
      headingItalic: secondHalf ? `${secondHalf}?` : undefined,
      paragraphs: [
        `${product.title} are precision-crafted from durable ${product.material.toLowerCase()} engineered to protect your product in transit while creating an unmistakable unboxing moment. ${product.description}`,
        `Australian brands choose them when packaging needs to look deliberate rather than generic. Available with ${product.tags.join(", ").toLowerCase()} styles, they ship flat for easy storage and assemble quickly on your packing bench.`,
        `Every detail can be customised to your product — from exact internal millimeter dimensions and inserts to inside-and-outside CMYK or Pantone printing, foil accents, and protective laminations.`,
      ],
    },
    {
      headingNormal: `Why choose custom ${firstHalf}`,
      headingItalic: secondHalf ? `${secondHalf} in Australia?` : "in Australia?",
      paragraphs: [
        `Manufactured for businesses across ${product.industry.join(", ").toLowerCase()}, each run uses recyclable board and food-safe ink options without hidden plate or die-cutting setup charges.`,
        `Start with low minimum orders (${product.minQty.toLowerCase()}) to test market fit, or scale smoothly into wholesale volume tiers with complimentary 2D dielines, interactive 3D digital proofs, and ${product.leadTime.toLowerCase()} with free Australia-wide delivery.`,
        `Whether you are shipping direct-to-consumer parcel orders, stocking retail shelves, or curating corporate gift hampers, our prepress and structural team ensures crisp creases and consistent brand colour across every batch.`,
      ],
    },
  ];
}

export default function ProductLongDescriptionSection({
  product,
  contentDoc,
}: ProductLongDescriptionSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const sections =
    contentDoc?.longDescriptionSections && contentDoc.longDescriptionSections.length > 0
      ? contentDoc.longDescriptionSections
      : product.longDescriptionSections && product.longDescriptionSections.length > 0
      ? product.longDescriptionSections
      : buildFallbackSections(product);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
  };

  // Smooth navy indicator bar on right matching Figma (starts at 52%, fills to 100% on scroll)
  const indicatorHeightPercent = 52 + scrollProgress * 48;

  return (
    <section
      aria-label={`${product.title} detailed description`}
      className="w-full bg-white py-7 sm:py-9 lg:py-11 select-none"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div className="relative flex items-stretch gap-4 sm:gap-6">
          {/* Scrollable Long-Form Content Area (Native scrollbar hidden; custom Figma track on right) */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex-1 max-h-[300px] sm:max-h-[330px] overflow-y-auto pr-2 sm:pr-4 space-y-6 sm:space-y-7 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {sections.map((sec, idx) => (
              <div key={`${sec.headingNormal}-${idx}`}>
                <h2
                  className="text-[24px] sm:text-[28px] lg:text-[34px] text-[#041F49] leading-[1.15] tracking-[-0.02em] mb-2.5 sm:mb-3"
                  style={{ fontWeight: 300 }}
                >
                  <span>{sec.headingNormal}</span>
                  {sec.headingItalic && (
                    <>
                      {" "}
                      <span className="italic">{sec.headingItalic}</span>
                    </>
                  )}
                </h2>

                <div
                  className="space-y-2.5 text-[12.5px] sm:text-[13.5px] text-[#334155] leading-[1.62]"
                  style={{ fontWeight: 300 }}
                >
                  {sec.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Custom Right Vertical Progress Track (Matches Figma Navy + Light Slate Line) */}
          <div
            aria-hidden="true"
            className="w-[2px] bg-[#E2E8F0] relative shrink-0 rounded-full overflow-hidden"
          >
            <div
              className="w-full bg-[#041F49] transition-all duration-150 ease-out"
              style={{ height: `${indicatorHeightPercent}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
