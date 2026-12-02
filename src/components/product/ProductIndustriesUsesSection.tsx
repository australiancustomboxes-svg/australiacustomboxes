"use client";

import React, { useState } from "react";
import Image from "next/image";

interface IndustryCardItem {
  id: string;
  tag: string;
  title: string;
  bottomTag: string;
  image: string;
  defaultMode: "navy" | "gold" | "photo";
  revealTheme: "navy" | "gold";
  revealHeadline: string;
  revealSubtitle: string;
  revealExample: string;
}

const INDUSTRY_CARDS: IndustryCardItem[] = [
  {
    id: "jewelry",
    tag: "JEWELRY",
    title: "Jewelry",
    bottomTag: "RINGS · NECKLACES",
    image: "/images/products/rigid-boxes/Custom Sliding-Drawer-Boxes/Sliding-Drawer-Box-With-Products.webp",
    defaultMode: "navy",
    revealTheme: "navy",
    revealHeadline: "Rings, necklaces, bracelets",
    revealSubtitle: "Presentation that matches the piece inside.",
    revealExample:
      "Example: velvet or fitted cardstock insert with die-cuts to hold each piece in place.",
  },
  {
    id: "perfume",
    tag: "PERFUME",
    title: "Perfume",
    bottomTag: "FRAGRANCE · SETS",
    image: "/images/products/cosmetics-boxes/Custom Perfume Boxes/Shoulder-Neck-Perfume-Box.webp",
    defaultMode: "photo",
    revealTheme: "navy",
    revealHeadline: "Signature bottles & gift sets",
    revealSubtitle: "Elevated protection for delicate glass flacons.",
    revealExample:
      "Example: fitted cradle insert with shoulder-neck rigid lid and foil logo.",
  },
  {
    id: "watches-accessories",
    tag: "WATCHES & ACCESSORIES",
    title: "Watches & Accessories",
    bottomTag: "WATCHES · CUFFLINKS",
    image: "/images/products/rigid-boxes/Custom Presentation Boxes/Luxury Presentation Box.webp",
    defaultMode: "photo",
    revealTheme: "gold",
    revealHeadline: "Timepieces & leather accessories",
    revealSubtitle: "Weighted rigid construction that feels built to keep.",
    revealExample:
      "Example: partitioned presentation tray with ribbon pulls for each item.",
  },
  {
    id: "electronics",
    tag: "ELECTRONICS",
    title: "Electronics",
    bottomTag: "DEVICES · AUDIO",
    image: "/images/products/mailer-boxes/Custom Black Mailer Boxes/Black Mailer Boxes With Divider.webp",
    defaultMode: "photo",
    revealTheme: "navy",
    revealHeadline: "Tech devices & audio gear",
    revealSubtitle: "Sleek, shock-absorbing fit right out of the box.",
    revealExample:
      "Example: corrugated die-cut divider compartments separating cables and devices.",
  },
  {
    id: "cosmetics-skincare",
    tag: "COSMETICS & SKINCARE",
    title: "Cosmetics & Skincare",
    bottomTag: "SERUMS · KITS",
    image: "/images/products/cosmetics-boxes/Custom Skincare Boxes/Skincare-Boxes.webp",
    defaultMode: "photo",
    revealTheme: "navy",
    revealHeadline: "Serums, creams & beauty kits",
    revealSubtitle: "Retail-ready presentation built for shelf and unboxing.",
    revealExample:
      "Example: window-cut carton or 350 gsm SBS auto-lock box for heavy glass droppers.",
  },
  {
    id: "brand-pr",
    tag: "BRAND",
    title: "PR Kits & Gifts",
    bottomTag: "PR · PROMO KITS",
    image: "/images/products/gift-boxes/Custom Corporate Gift Boxes/Rigid Corporate Gift Boxes.webp",
    defaultMode: "gold",
    revealTheme: "gold",
    revealHeadline: "PR packages & promo kits",
    revealSubtitle: "An unboxing worth posting.",
    revealExample:
      "Example: hinged magnetic rigid box with branded inserts and custom tissue.",
  },
  {
    id: "apparel",
    tag: "APPAREL",
    title: "Apparel",
    bottomTag: "SHIRTS · SCARVES",
    image: "/images/products/folding-cartons/Six Corner Boxes/Six-corner-Box.webp",
    defaultMode: "photo",
    revealTheme: "navy",
    revealHeadline: "Shirts, knitwear & accessories",
    revealSubtitle: "Structured flat-fold boxes with crisp retail presence.",
    revealExample:
      "Example: printed tissue wrap sealed with custom foil stickers inside.",
  },
  {
    id: "gourmet-foods",
    tag: "GOURMET FOODS",
    title: "Gourmet Foods",
    bottomTag: "CHOCOLATES · TREATS",
    image: "/images/products/bakery-boxes/Custom Chocolate Boxes/Rigid-Chocolate-Boxes.webp",
    defaultMode: "photo",
    revealTheme: "gold",
    revealHeadline: "Chocolates, confectionery & treats",
    revealSubtitle: "Food-grade board that keeps artisanal treats fresh.",
    revealExample:
      "Example: grease-resistant trays and grid dividers tailored to chocolates and bakes.",
  },
];

export default function ProductIndustriesUsesSection() {
  const [tappedCards, setTappedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setTappedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      aria-labelledby="industries-uses-heading"
      className="w-full bg-white py-12 sm:py-16 lg:py-20 select-none"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        {/* ════════════════════════════════════════════════════════════════
            1. HEADER ROW
           ════════════════════════════════════════════════════════════════ */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
            <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/75">
              INDUSTRIES &amp; USES
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2
              id="industries-uses-heading"
              className="text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-[-0.02em]"
              style={{ fontWeight: 300 }}
            >
              <span className="text-[#041F49]">Where presentation</span>
              <br />
              <span className="text-[#986400] italic">sells the product.</span>
            </h2>

            <p
              className="text-[12.5px] sm:text-[13.5px] text-[#5B6E8A] md:text-right"
              style={{ fontWeight: 300 }}
            >
              Hover or tap a card to see how brands set up the box.
            </p>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            2. 8-CARD SQUARE GRID (4 cols desktop, 2 cols tablet, 1/2 mobile)
           ════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {INDUSTRY_CARDS.map((card) => {
            const isToggled = !!tappedCards[card.id];
            const isPhotoDefault = card.defaultMode === "photo";
            const panelTheme =
              card.defaultMode === "gold" || (isPhotoDefault && card.revealTheme === "gold")
                ? "gold"
                : "navy";

            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(card.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCard(card.id);
                  }
                }}
                aria-pressed={isToggled}
                aria-label={`${card.title} — ${card.revealHeadline}`}
                className="group relative w-full aspect-square rounded-[14px] overflow-hidden bg-[#F4F2EE] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F2B329]"
              >
                {/* 1:1 Square Product Image Layer */}
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle Bottom-Only Photo Overlay Caption */}
                <div
                  className={`absolute inset-0 flex flex-col justify-end p-4 sm:p-5 transition-opacity duration-300 ${
                    isPhotoDefault
                      ? isToggled
                        ? "opacity-0 pointer-events-none"
                        : "opacity-100 lg:group-hover:opacity-0"
                      : isToggled
                      ? "opacity-100"
                      : "opacity-0 lg:group-hover:opacity-100"
                  }`}
                  style={{
                    background:
                      "linear-gradient(to top, rgba(4, 31, 73, 0.68) 0%, rgba(4, 31, 73, 0.16) 24%, transparent 42%)",
                  }}
                >
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="text-[15px] sm:text-[16px] font-semibold text-white leading-tight">
                      {card.title}
                    </h3>
                    <span className="text-[8.5px] sm:text-[9px] font-bold uppercase tracking-[1.4px] text-[#F2B329] text-right shrink-0">
                      {card.bottomTag}
                    </span>
                  </div>
                </div>

                {/* Solid Setup Details Panel (Always visible on Card 1/6 by default; Hover/Tap on photo cards) */}
                <div
                  className={`absolute inset-0 p-5 sm:p-6 flex flex-col justify-between transition-opacity duration-300 ${
                    isPhotoDefault
                      ? isToggled
                        ? "opacity-100"
                        : "opacity-0 lg:group-hover:opacity-100"
                      : isToggled
                      ? "opacity-0"
                      : "opacity-100 lg:group-hover:opacity-0"
                  } ${
                    panelTheme === "gold"
                      ? "bg-[#F2B329] text-[#041F49]"
                      : "bg-[#041F49] text-white"
                  }`}
                >
                  {/* Top Info */}
                  <div>
                    <span
                      className={`block text-[9px] font-bold uppercase tracking-[2px] mb-2.5 ${
                        panelTheme === "gold" ? "text-[#041F49]/75" : "text-white/65"
                      }`}
                    >
                      {card.tag}
                    </span>
                    <h3 className="text-[16px] sm:text-[17.5px] font-medium leading-snug mb-2">
                      {card.revealHeadline}
                    </h3>
                    <p
                      className={`text-[12px] sm:text-[12.5px] leading-relaxed ${
                        panelTheme === "gold" ? "text-[#041F49]/85" : "text-white/75"
                      }`}
                      style={{ fontWeight: 300 }}
                    >
                      {card.revealSubtitle}
                    </p>
                  </div>

                  {/* Bottom Example Setup Note */}
                  <div
                    className={`pt-3.5 border-t text-[11px] sm:text-[11.5px] leading-relaxed ${
                      panelTheme === "gold"
                        ? "border-[#041F49]/20 text-[#041F49]/90"
                        : "border-white/15 text-white/80"
                    }`}
                    style={{ fontWeight: 300 }}
                  >
                    {card.revealExample}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
