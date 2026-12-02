"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProductItem } from "@/config/productsData";

interface OptionCardItem {
  tag: string;
  title: string;
  description: string;
  image: string;
  contain?: boolean;
}

interface OptionCategoryTab {
  key: string;
  label: string;
  items: OptionCardItem[];
}

const OPTION_TABS: OptionCategoryTab[] = [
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
        image: "/images/materials/duplexchipboard.jpg",
      },
      {
        tag: "HEAVY-DUTY",
        title: "Thick Cardboard",
        description: "Extra strength and protection for heavier products.",
        image: "/images/materials/thick-cardboard.jpg",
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
        image: "/images/materials/rigid-board.webp",
      },
      {
        tag: "ORGANIC TEXTURE",
        title: "Natural Kraft Wrap",
        description: "Unbleached earthy kraft paper finish ideal for sustainable brand storytelling.",
        image: "/images/materials/paperboard.webp",
      },
      {
        tag: "SPECIALTY LINEN",
        title: "Textured Specialty Paper",
        description: "Woven linen, metallic, and tactile grain wraps for keepsake presentation.",
        image: "/images/products/rigid-boxes/Custom Collapsible Rigid Boxes/Collapsible-Rigid-Box.webp",
        contain: true,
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
        image: "/images/materials/corrugated-board.webp",
      },
      {
        tag: "LOW MINIMUMS",
        title: "Digital CMYK Printing",
        description: "Plate-free vibrant colour printing tailored for short runs and samples.",
        image: "/images/products/mailer-boxes/Custom Full Color Mailer Boxes/Full Color Mailer Boxes.webp",
        contain: true,
      },
      {
        tag: "EXACT COLOUR",
        title: "Pantone (PMS) Spot Ink",
        description: "Calibrated brand colour matching inside and outside using soy-based eco inks.",
        image: "/images/customisation/Glossy Australian Box Logo on Navy Paper.webp",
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
        image: "/images/products/rigid-boxes/Custom Magnetic Closure Boxes/Magnetic Closure Boxes.webp",
        contain: true,
      },
      {
        tag: "VIBRANT SHINE",
        title: "Gloss Lamination",
        description: "Moisture-resistant high-gloss finish that enhances rich photography and colours.",
        image: "/images/customisation/Glossy Australian Box Logo on Navy Paper.webp",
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
        image: "/images/products/mailer-boxes/Mailer Boxes with Sleeves/Custom-Mailer-Box-With-Sleeve.webp",
        contain: true,
      },
      {
        tag: "PRODUCT REVEAL",
        title: "Die-Cut Viewing Windows",
        description: "Custom window cutouts with optional clear protective window film patching.",
        image: "/images/products/retail-boxes/Custom Gable Boxes/Gable-Boxes-With-Window.webp",
        contain: true,
      },
      {
        tag: "BRANDED EXTRAS",
        title: "Tissue Paper & Inserts",
        description: "Matching custom tissue paper, custom stickers, ribbon pulls, and tamper seals.",
        image: "/images/products/packaging-accessories/Custom Tissue Paper/Printed Tissue Paper With Sticker.webp",
        contain: true,
      },
    ],
  },
  {
    key: "inserts",
    label: "Inserts",
    items: [
      {
        tag: "ECO-FRIENDLY FIT",
        title: "Die-Cut Cardboard Inserts",
        description: "100% recyclable precision-folded cavities engineered around your exact item shape.",
        image: "/images/products/mailer-boxes/Custom Mailer Boxes with Inserts/Custom-Mailer-Boxes-with-Inserts.webp",
        contain: true,
      },
      {
        tag: "SHOCK ABSORPTION",
        title: "Fitted Set Dividers",
        description: "Custom card & corrugated cradles keeping glass, tech, and sets firmly in place.",
        image: "/images/products/rigid-boxes/Custom Presentation Boxes/Rigid Presentation Boxes With Inserts .webp",
        contain: true,
      },
      {
        tag: "MULTI-PRODUCT",
        title: "Corrugated Dividers",
        description: "Interlocking partition grids separating multiple bottles, jars, or accessories.",
        image: "/images/materials/corrugated-board.webp",
      },
    ],
  },
];

interface ProductMaterialsOptionsSectionProps {
  product: ProductItem;
}

export default function ProductMaterialsOptionsSection({
  product,
}: ProductMaterialsOptionsSectionProps) {
  const [activeKey, setActiveKey] = useState<string>("materials");

  const activeCategory =
    OPTION_TABS.find((t) => t.key === activeKey) || OPTION_TABS[0];

  const shortProductName = product.title
    .replace(/^Custom\s+/i, "")
    .toLowerCase();

  return (
    <section
      aria-labelledby="materials-customization-heading"
      className="w-full bg-white py-12 sm:py-16 lg:py-20 select-none"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        {/* ════════════════════════════════════════════════════════════════
            1. HEADER: Eyebrow, Heading & Subtitle
           ════════════════════════════════════════════════════════════════ */}
        <div className="mb-8 sm:mb-10">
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
            Mix and match materials, print methods, coatings, and finishing touches to create {shortProductName} that are entirely yours.
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            2. MAIN CONTENT: Vertical Tabs (Desktop) / Horizontal Scroll (Mobile) + 3-Col Cards
           ════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 xl:gap-10 items-start">
          {/* Switchable Category Pills */}
          <div
            role="tablist"
            aria-label="Customization option categories"
            className="lg:col-span-3 flex flex-row lg:flex-col gap-2.5 sm:gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none"
          >
            {OPTION_TABS.map((tab) => {
              const isActive = activeKey === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveKey(tab.key)}
                  className={`h-[40px] sm:h-[42px] px-5 rounded-full text-[12px] sm:text-[12.5px] whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 lg:w-full lg:max-w-[230px] flex items-center justify-center ${
                    isActive
                      ? "bg-[#F2B329] border border-[#F2B329] text-[#041F49] font-bold shadow-[0_6px_16px_-4px_rgba(242,179,41,0.45)]"
                      : "bg-white border border-[#2B4368]/60 hover:border-[#041F49] text-[#041F49] font-semibold"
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
            className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {activeCategory.items.map((item) => (
              <article key={item.title} className="group flex flex-col">
                {/* 3:2 Container matching landscape photos & uncapped contain for square mockups */}
                <div className="relative w-full aspect-[3/2] bg-[#F4F2EE] rounded-[2px] overflow-hidden mb-3.5">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                    className={`${
                      item.contain ? "object-contain p-1.5" : "object-cover"
                    } object-center group-hover:scale-105 transition-transform duration-500`}
                  />
                </div>

                {/* Eyebrow Tag */}
                <span className="text-[9.5px] font-bold uppercase tracking-[1.8px] text-[#986400] mb-1">
                  {item.tag}
                </span>

                {/* Card Title */}
                <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-[#041F49] tracking-tight mb-1.5">
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className="text-[12.5px] text-[#5B6E8A] leading-[1.55]"
                  style={{ fontWeight: 300 }}
                >
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
