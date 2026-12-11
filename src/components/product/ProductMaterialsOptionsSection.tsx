"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProductItem } from "@/config/productsData";

interface OptionCardItem {
  tag: string;
  title: string;
  description: string;
  image: string;
}

interface OptionCategoryTab {
  key: string;
  label: string;
  items: OptionCardItem[];
}

const RIGID_OPTION_TABS: OptionCategoryTab[] = [
  {
    key: "materials",
    label: "Materials",
    items: [
      {
        tag: "RECYCLED PULP",
        title: "Grey Chipboard",
        description: "Thick grey board with a solid structure and sturdy base.",
        image: "/images/materials/greychipboard.jpg",
      },
      {
        tag: "TWO-LAYER",
        title: "Duplex Chipboard",
        description: "A smooth coated side and a sturdy uncoated back.",
        image: "/images/materials/options/duplex-chipboard.webp",
      },
      {
        tag: "HEAVY-DUTY",
        title: "Thick Cardboard",
        description: "Extra strength and protection for heavier products.",
        image: "/images/materials/options/thick-cardboard.webp",
      },
    ],
  },
  {
    key: "wrapping",
    label: "Wrapping",
    items: [
      {
        tag: "SMOOTH ART PAPER",
        title: "SBS Art Paper Wrap",
        description: "157gsm coated paper wrap engineered for crisp, edge-to-edge full colour print.",
        image: "/images/materials/options/sbs-art-paper-wrap.webp",
      },
      {
        tag: "ORGANIC TEXTURE",
        title: "Natural Kraft Wrap",
        description: "Unbleached earthy kraft paper finish ideal for natural brand storytelling.",
        image: "/images/materials/options/natural-kraft-wrap.webp",
      },
      {
        tag: "SPECIALTY LINEN",
        title: "Textured Specialty Paper",
        description: "Woven linen, metallic, and tactile grain wraps for keepsake presentation.",
        image: "/images/materials/options/textured-specialty-paper.webp",
      },
    ],
  },
  {
    key: "printing-options",
    label: "Printing Options",
    items: [
      {
        tag: "BULK PRECISION",
        title: "Offset Lithographic",
        description: "High-definition CMYK offset printing for sharp typography and bulk retail runs.",
        image: "/images/materials/options/offset-lithographic-printing.webp",
      },
      {
        tag: "LOW MINIMUMS",
        title: "Digital CMYK Printing",
        description: "Plate-free vibrant colour printing tailored for short runs and samples.",
        image: "/images/materials/options/digital-cmyk-printing.webp",
      },
      {
        tag: "EXACT COLOUR",
        title: "Pantone (PMS) Spot Ink",
        description: "Calibrated Pantone brand colour matching inside and outside using soy-based inks.",
        image: "/images/materials/options/pantone-pms-spot-ink.webp",
      },
    ],
  },
  {
    key: "coating-laminations",
    label: "Coating & Laminations",
    items: [
      {
        tag: "ANTI-SCUFF",
        title: "Matte Lamination",
        description: "Smooth, non-reflective protective layer that resists fingerprints and scuffs.",
        image: "/images/customisation/soft-touch.webp",
      },
      {
        tag: "VELVET TOUCH",
        title: "Soft-Touch Lamination",
        description: "Plush suede-like tactile coating delivering a luxury unboxing feel.",
        image: "/images/materials/options/soft-touch-lamination.webp",
      },
      {
        tag: "VIBRANT SHINE",
        title: "Gloss Lamination",
        description: "Moisture-resistant high-gloss finish that enhances rich photography and colours.",
        image: "/images/materials/options/gloss-lamination.webp",
      },
    ],
  },
  {
    key: "finishing-techniques",
    label: "Finishing Techniques",
    items: [
      {
        tag: "METALLIC FOIL",
        title: "Hot Foil Stamping",
        description: "Gold, silver, rose gold, or copper foil stamped cleanly onto lids and logos.",
        image: "/images/customisation/foil-stamping.webp",
      },
      {
        tag: "TACTILE RELIEF",
        title: "Embossing & Debossing",
        description: "Raised or recessed dimensional impression that brings logos to life.",
        image: "/images/customisation/emboss-deboss.webp",
      },
      {
        tag: "HIGHLIGHT GLOSS",
        title: "Raised Spot UV",
        description: "Glossy UV accents layered over matte board for subtle light-catching contrast.",
        image: "/images/customisation/spot-uv.webp",
      },
    ],
  },
  {
    key: "add-ons",
    label: "Add-ons",
    items: [
      {
        tag: "OUTER BAND",
        title: "Belly Bands & Sleeves",
        description: "Custom printed wrap-around sleeves for seasonal promotions and SKU variants.",
        image: "/images/materials/options/belly-bands-sleeves.webp",
      },
      {
        tag: "PRODUCT REVEAL",
        title: "Die-Cut Viewing Windows",
        description: "Custom window cutouts with optional clear protective window film patching.",
        image: "/images/materials/options/die-cut-viewing-windows.webp",
      },
      {
        tag: "BRANDED EXTRAS",
        title: "Tissue Paper & Inserts",
        description: "Matching custom tissue paper, custom stickers, ribbon pulls, and tamper seals.",
        image: "/images/materials/options/tissue-paper-inserts.webp",
      },
    ],
  },
  {
    key: "inserts",
    label: "Inserts",
    items: [
      {
        tag: "RECYCLABLE FIT",
        title: "Die-Cut Cardboard Inserts",
        description: "100% recyclable precision-folded cavities engineered around your exact item shape.",
        image: "/images/materials/options/die-cut-cardboard-inserts.webp",
      },
      {
        tag: "SHOCK ABSORPTION",
        title: "Fitted Set Dividers",
        description: "Custom card & corrugated cradles keeping glass, tech, and sets firmly in place.",
        image: "/images/materials/options/fitted-set-dividers.webp",
      },
      {
        tag: "MULTI-PRODUCT",
        title: "Corrugated Dividers",
        description: "Interlocking partition grids separating multiple bottles, jars, or accessories.",
        image: "/images/materials/options/corrugated-dividers.webp",
      },
    ],
  },
];

const STANDARD_BOX_MATERIALS: OptionCardItem[] = [
  {
    tag: "RECYCLED PULP",
    title: "Cardboard",
    description:
      "Sturdy, versatile board that balances strength and cost for everyday boxes, gift packaging and product presentation.",
    image: "/images/materials/corrugated-board.webp",
  },
  {
    tag: "RECYCLED PULP",
    title: "Paperboard",
    description:
      "Lightweight, smooth-surfaced board that prints sharply in full colour; ideal for folding cartons, cosmetics and retail packaging.",
    image: "/images/materials/paperboard.jpg",
  },
  {
    tag: "RECYCLED PULP",
    title: "Corrugated",
    description: "Fluted, cushioned board for dependable protection in transit.",
    image: "/images/materials/corrugated-cardboard.jpg",
  },
  {
    tag: "RECYCLED PULP",
    title: "Grey Chipboard",
    description: "Thick grey board with a solid structure and sturdy base.",
    image: "/images/materials/rigid-stock.jpg",
  },
  {
    tag: "TWO-LAYER",
    title: "Duplex Chipboard",
    description: "A smooth coated side and a sturdy uncoated back.",
    image: "/images/materials/options/duplex-chipboard.webp",
  },
  {
    tag: "HEAVY-DUTY",
    title: "Thick Cardboard",
    description: "Extra strength and protection for heavier products.",
    image: "/images/materials/options/thick-cardboard.webp",
  },
];

const PAPER_BAG_MATERIALS: OptionCardItem[] = [
  {
    tag: "COATED PAPER",
    title: "Coated Paper",
    description: "Smooth paper for vibrant full-colour printing and refined finishes.",
    image: "/images/materials/paper-bags/coated-paper.webp",
  },
  {
    tag: "NATURAL FIBRE",
    title: "Kraft Paper",
    description: "Natural kraft paper for sturdy, recyclable carry bags.",
    image: "/images/materials/paper-bags/kraft-paper.webp",
  },
  {
    tag: "SPECIALTY STOCK",
    title: "Specialty Paper",
    description: "Distinctive textured paper stocks for premium branded bags.",
    image: "/images/materials/paper-bags/specialty-paper.webp",
  },
  {
    tag: "STRUCTURED",
    title: "White Cardboard",
    description: "Sturdy white board for structured bags with a clean printed finish.",
    image: "/images/materials/paper-bags/white-cardboard.webp",
  },
];

const STANDARD_BOX_OPTION_TABS = RIGID_OPTION_TABS
  .filter((tab) => tab.key !== "wrapping")
  .map((tab) =>
    tab.key === "materials" ? { ...tab, items: STANDARD_BOX_MATERIALS } : tab
  );

const PAPER_BAG_OPTION_TABS = STANDARD_BOX_OPTION_TABS.map((tab) =>
  tab.key === "materials" ? { ...tab, items: PAPER_BAG_MATERIALS } : tab
);

interface ProductMaterialsOptionsSectionProps {
  product?: ProductItem;
  categoryTitle?: string;
  categorySlug?: string;
  compact?: boolean;
}

export default function ProductMaterialsOptionsSection({
  product,
  categoryTitle,
  categorySlug,
  compact = false,
}: ProductMaterialsOptionsSectionProps) {
  const [activeKey, setActiveKey] = useState<string>("materials");

  const isRigidBoxes =
    product?.categorySlug === "custom-rigid-boxes" ||
    categorySlug === "custom-rigid-boxes";
  const isPaperBags =
    product?.categorySlug === "custom-paper-bags" ||
    categorySlug === "custom-paper-bags";
  const optionTabs = isRigidBoxes
    ? RIGID_OPTION_TABS
    : isPaperBags
      ? PAPER_BAG_OPTION_TABS
      : STANDARD_BOX_OPTION_TABS;
  const selectedKey = optionTabs.some((tab) => tab.key === activeKey)
    ? activeKey
    : "materials";
  const activeCategory =
    optionTabs.find((tab) => tab.key === selectedKey) || optionTabs[0];

  const shortProductName = (product?.title || categoryTitle || "custom packaging")
    .replace(/^Custom\s+/i, "")
    .toLowerCase();

  return (
    <section
      id="materials"
      aria-labelledby="materials-customization-heading"
      className={`w-full scroll-mt-24 bg-white ${
        compact ? "py-8 sm:py-10 lg:py-12" : "py-12 sm:py-16 lg:py-20"
      } select-none`}
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        {/* ════════════════════════════════════════════════════════════════
            1. HEADER: Eyebrow, Heading & Subtitle
           ════════════════════════════════════════════════════════════════ */}
        <div className={`${compact ? "mb-6 sm:mb-8" : "mb-8 sm:mb-10"}`}>
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
            <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/75">
              MATERIALS
            </span>
          </div>

          <h2
            id="materials-customization-heading"
            className="text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] tracking-[-0.02em] mb-3"
            style={{ fontWeight: 300 }}
          >
            <span className="text-[#041F49]">Materials &amp; </span>
            <span className="text-[#F2B329]">Customization Options</span>
          </h2>

          <p
            className="text-[13.5px] sm:text-[14.5px] text-[#5B6E8A] leading-relaxed max-w-[720px]"
            style={{ fontWeight: 300 }}
          >
            Mix and match materials, print methods, coatings, and finishing touches to create{" "}
            {isPaperBags ? shortProductName : "a two-piece box"} that&apos;s entirely yours.
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            2. MAIN CONTENT: Vertical Tabs (Desktop) / Horizontal Scroll (Mobile) + 3-Col Cards
           ════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-stretch">
          {/* Switchable Category Pills */}
          <div
            role="tablist"
            aria-label="Customization option categories"
            className="lg:col-span-3 flex flex-row lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none"
          >
            {optionTabs.map((tab) => {
              const isActive = selectedKey === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveKey(tab.key)}
                  className={`h-[40px] lg:h-[42px] px-5 rounded-full text-[12px] sm:text-[12.5px] whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 lg:w-full flex items-center justify-center border-[1.5px] ${
                    isActive
                      ? "bg-[#F2B329] border-[#F2B329] text-[#041F49] font-bold shadow-[0_8px_18px_-6px_rgba(242,179,41,0.55)]"
                      : "bg-white border-[#CBD5E1] hover:border-[#041F49] hover:bg-[#F8FAFC] text-[#041F49] font-semibold"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 3-Card Display Grid */}
          <div
            role="tabpanel"
            aria-label={activeCategory.label}
            className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch"
          >
            {activeCategory.items.map((item) => (
              <article
                key={item.title}
                className="group h-full flex flex-col rounded-xl bg-white border border-[#E5EBF5] overflow-hidden shadow-[0_6px_18px_-8px_rgba(4,31,73,0.10)] hover:border-[#F2B329]/75 hover:shadow-[0_14px_30px_-10px_rgba(4,31,73,0.16)] transition-all duration-300"
              >
                {/* Uniform 3:2 Image Frame */}
                <div className="relative w-full aspect-[3/2] bg-[#F6F4EF] border-b border-[#E5EBF5] overflow-hidden shrink-0">
                  <Image
                    src={
                      item.image
                    }
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Uniform Card Content */}
                <div className="flex-1 flex flex-col p-4 sm:p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[1.8px] text-[#986400] mb-1.5">
                    {item.tag}
                  </span>

                  <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-[#041F49] tracking-tight leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p
                    className="text-[12.5px] sm:text-[13px] text-[#5B6E8A] leading-[1.55]"
                    style={{ fontWeight: 300 }}
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
