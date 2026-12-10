"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Quote } from "lucide-react";

export interface ReviewItem {
  id: number;
  rating: number;
  text: string;
  author: string;
  source: string;
  city?: string;
}

const reviewsData: ReviewItem[] = [
  {
    id: 1,
    rating: 5,
    text: "Your customer's own words go here: what they ordered, how it arrived and how the boxes looked. Your customer's own words go here: what they ordered, how it arrived and how the boxes looked.",
    author: "[Customer name]",
    source: "Google",
    city: "Melbourne, VIC",
  },
  {
    id: 2,
    rating: 5,
    text: "Your customer's own words go here: what they ordered, how it arrived and how the boxes looked. Your customer's own words go here: what they ordered, how it arrived and how the boxes looked.",
    author: "[Customer name]",
    source: "Google",
    city: "Sydney, NSW",
  },
  {
    id: 3,
    rating: 5,
    text: "Your customer's own words go here: what they ordered, how it arrived and how the boxes looked. Your customer's own words go here: what they ordered, how it arrived and how the boxes looked.",
    author: "[Customer name]",
    source: "Google",
    city: "Brisbane, QLD",
  },
];

const brandLogos: {
  name: string;
  src: string;
  width: number;
  height: number;
  className: string;
  wordmark?: string;
  wordmarkClassName?: string;
}[] = [
  { name: "CVS Pharmacy", src: "/images/brand-logos/cvs.svg", width: 181, height: 24, className: "w-[76px] h-5" },
  { name: "Coca-Cola", src: "/images/brand-logos/coca-cola.svg", width: 24, height: 24, className: "w-7 h-7" },
  { name: "Starbucks", src: "/images/brand-logos/starbucks.svg", width: 24, height: 24, className: "w-6 h-6" },
  { name: "Visa", src: "/images/brand-logos/visa.svg", width: 24, height: 24, className: "w-7 h-6" },
  { name: "DoorDash", src: "/images/brand-logos/doordash.svg", width: 24, height: 24, className: "w-5 h-5", wordmark: "DOORDASH", wordmarkClassName: "text-[10px] font-bold text-[#FF3008]" },
  { name: "Mastercard", src: "/images/brand-logos/mastercard.svg", width: 24, height: 24, className: "w-7 h-6" },
  { name: "Uber", src: "/images/brand-logos/uber.svg", width: 927, height: 322, className: "w-[48px] h-5" },
  { name: "Capital One", src: "/images/brand-logos/capital-one.svg", width: 418, height: 150, className: "w-[66px] h-6" },
  { name: "Microsoft", src: "/images/brand-logos/microsoft.svg", width: 256, height: 256, className: "w-3.5 h-3.5", wordmark: "Microsoft", wordmarkClassName: "text-[12px] font-semibold text-[#5E5E5E]" },
  { name: "Netflix", src: "/images/brand-logos/netflix.svg", width: 551, height: 1000, className: "w-3.5 h-6", wordmark: "NETFLIX", wordmarkClassName: "text-[11px] font-black tracking-wide text-[#E50914]" },
  { name: "Amazon", src: "/images/brand-logos/amazon.svg", width: 603, height: 182, className: "w-[54px] h-5" },
];

interface CustomerReviewsSectionProps {
  compact?: boolean;
}

export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  compact = false,
}) => {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className={`w-full bg-[#FFFFFF] ${
        compact ? "py-8 sm:py-10 lg:py-12" : "py-10 sm:py-12 lg:py-14"
      } select-none`}
    >
      {/* Outer Container aligned with site-container */}
      <div className="site-container">
        {/* ════════════════════════════════════════════════════════════════
            TOP ROW: Section Heading & Trust Badges (Google + Trustpilot)
           ════════════════════════════════════════════════════════════════ */}
        <div
          className={`flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 ${
            compact ? "pb-4 sm:pb-5" : "pb-6 sm:pb-8"
          } border-b border-gray-100`}
        >
          {/* Left: Heading & Subtitle */}
          <div>
            <h2
              id="reviews-heading"
              className="text-[#041F49] text-[26px] sm:text-[32px] lg:text-[38px] font-bold tracking-tight"
              style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
            >
              What customers say
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-5 h-[2px] bg-[#F2B329] rounded-full inline-block shrink-0" aria-hidden="true" />
              <p
                className="text-[#64748B] text-[13px] sm:text-[14px] font-normal leading-relaxed"
                style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
              >
                Real reviews from real orders, each linked to its source.
              </p>
            </div>
          </div>

          {/* Right: Google Rating + Trustpilot Rating + View All Button */}
          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3.5 sm:gap-6 w-full lg:w-auto pt-1 lg:pt-0">
            {/* Badges Group */}
            <div className="flex items-center gap-3.5 sm:gap-6">
              <Image
                src="/images/reviews/google-reviews.png"
                alt="Google Reviews"
                width={3840}
                height={2160}
                className="h-[58px] w-[104px] sm:h-[63px] sm:w-[112px] object-contain"
              />

              {/* Vertical Separator */}
              <div className="w-px h-7 sm:h-8 bg-gray-200" aria-hidden="true" />

              <Image
                src="/images/reviews/trustpilot-reviews.png"
                alt="Trustpilot reviews"
                width={1361}
                height={633}
                className="h-[43px] w-[92px] sm:h-[47px] sm:w-[100px] object-contain"
              />
            </div>

            {/* "View All" Button */}
            <Link
              href="/reviews"
              className="group inline-flex items-center gap-1.5 sm:gap-2 bg-[#F2B329] hover:bg-[#e2a420] text-[#041F49] font-semibold text-[12.5px] sm:text-[13px] px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm transition-all duration-200 active:scale-95 ml-auto sm:ml-2"
              style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
            >
              <span>View All</span>
              <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-[#041F49] text-[#F2B329] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[2.5]" />
              </span>
            </Link>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            MIDDLE ROW: Client / Brand Logos Bar
           ════════════════════════════════════════════════════════════════ */}
        <div
          className={`${
            compact ? "py-4 sm:py-5" : "py-6 sm:py-9"
          } overflow-x-auto scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none]`}
        >
          <div
            aria-label="Brands featured in customer reviews"
            className="flex items-center justify-between gap-6 sm:gap-8 min-w-[760px] opacity-80 hover:opacity-100 transition-opacity px-1"
          >
            {brandLogos.map((logo) => (
              <div
                key={logo.name}
                role="img"
                aria-label={logo.name}
                className="flex shrink-0 items-center gap-1"
              >
                <Image
                  src={logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  className={`${logo.className} object-contain`}
                />
                {logo.wordmark && (
                  <span className={logo.wordmarkClassName}>{logo.wordmark}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            BOTTOM ROW: Customer Review Cards (3-column Grid)
           ════════════════════════════════════════════════════════════════ */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${compact ? "gap-4 lg:gap-6" : "gap-6 lg:gap-8"}`}>
          {reviewsData.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl sm:rounded-3xl ${
                compact ? "p-4 sm:p-5" : "p-6 sm:p-7"
              } border border-[#E9EFF6] shadow-[0_4px_24px_-6px_rgba(4,31,73,0.06)] flex flex-col justify-between transition-all duration-300 hover:shadow-[0_8px_30px_-6px_rgba(4,31,73,0.12)] hover:-translate-y-1`}
            >
              {/* Card Top: 5 Gold Stars & Quote Mark Icon */}
              <div>
                <div className={`flex items-center justify-between ${compact ? "mb-2.5" : "mb-4"}`}>
                  <div className="flex text-[#F2B329] text-[15px] gap-0.5" aria-label="5 stars rating">
                    {"★★★★★"}
                  </div>
                  <Quote className="w-6 h-6 text-[#CBD5E1] fill-[#CBD5E1]/40 stroke-none" />
                </div>

                {/* Review Body */}
                <p
                  className={`text-[#334155] ${
                    compact ? "text-[13px] sm:text-[13.5px] leading-[1.55]" : "text-[14px] sm:text-[14.5px] leading-[1.65]"
                  } font-light`}
                  style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
                >
                  {item.text}
                </p>
              </div>

              {/* Card Footer: Customer Name & Google Reviews Badge */}
              <div
                className={`${
                  compact ? "pt-3.5 mt-3.5" : "pt-6 mt-6"
                } border-t border-gray-100 flex items-center justify-between`}
              >
                <span
                  className="text-[#041F49] text-[13.5px] font-semibold"
                  style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
                >
                  {item.author}
                </span>

                {/* Google Reviews Logo */}
                <div className="flex items-center gap-1.5 select-none">
                  <span className="font-bold text-[13.5px] tracking-tight">
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                  </span>
                  <div className="flex flex-col -space-y-1">
                    <span className="text-[9px] text-[#64748B] font-medium leading-none">
                      Reviews
                    </span>
                    <span className="text-[8.5px] text-[#F2B329] leading-none">★★★★★</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
