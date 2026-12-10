"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from "lucide-react";

export interface ReviewItem {
  id: number;
  rating: number;
  text: string;
  author: string;
  industry: string;
}

const reviewsData: ReviewItem[] = [
  {
    id: 1,
    rating: 5,
    text: "Really happy with how our boxes turned out. The print quality was excellent, and the finish looked even better than we expected. The team was also helpful throughout the process.",
    author: "EverGlow Skincare",
    industry: "Skincare brand",
  },
  {
    id: 2,
    rating: 5,
    text: "We needed our candle boxes in a fairly tight timeframe, and everything arrived when promised. The boxes are sturdy, the colours look great, and communication was easy from start to finish.",
    author: "Willow & Wick",
    industry: "Candle brand",
  },
  {
    id: 3,
    rating: 5,
    text: "This was our first time ordering custom packaging, so we had quite a few questions. The team guided us through the sizing and design, and the final boxes came out exactly how we wanted.",
    author: "The Daily Crumb",
    industry: "Bakery",
  },
  {
    id: 4,
    rating: 5,
    text: "We've been looking for packaging that makes our orders feel a little more special. The quality is solid, the printing is sharp, and our customers love the unboxing experience. Will definitely consider them again.",
    author: "Coastal Collective",
    industry: "E-commerce",
  },
  {
    id: 5,
    rating: 5,
    text: "The attention to detail was impressive. We requested a few changes to the artwork, and the team handled them without any hassle. The finished packaging has a really premium feel.",
    author: "Maison Belle Fragrance",
    industry: "Fragrance brand",
  },
  {
    id: 6,
    rating: 5,
    text: "Good quality boxes and a smooth ordering experience. Pricing was reasonable, updates were consistent, and the delivery timeframe worked well for our launch. Overall, a great experience.",
    author: "PureForm Nutrition",
    industry: "Nutrition brand",
  },
];

interface CustomerReviewsSectionProps {
  compact?: boolean;
  showViewAll?: boolean;
}

export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  compact = false,
  showViewAll = true,
}) => {
  const [reviewPage, setReviewPage] = useState(0);
  const reviewsPerPage = 3;
  const pageCount = Math.ceil(reviewsData.length / reviewsPerPage);
  const visibleReviews = reviewsData.slice(
    reviewPage * reviewsPerPage,
    (reviewPage + 1) * reviewsPerPage
  );

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className={`w-full scroll-mt-24 bg-[#FFFFFF] ${
        compact ? "py-8 sm:py-10 lg:py-12" : "py-10 sm:py-12 lg:py-14"
      } select-none`}
    >
      {/* Outer Container aligned with site-container */}
      <div className="site-container">
        {/* ════════════════════════════════════════════════════════════════
            TOP ROW: Section Heading & View All Link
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
                Feedback from customers across a range of industries.
              </p>
            </div>
          </div>

          {/* Right: Slider Controls & View All Button */}
          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3.5 sm:gap-6 w-full lg:w-auto pt-1 lg:pt-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewPage((page) => Math.max(0, page - 1))}
                disabled={reviewPage === 0}
                aria-label="Previous reviews"
                className="w-9 h-9 rounded-full border border-[#D5DFEE] flex items-center justify-center text-[#041F49] hover:bg-[#041F49] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-[12px] text-[#64748B] tabular-nums" aria-live="polite">
                {reviewPage + 1} / {pageCount}
              </span>
              <button
                type="button"
                onClick={() =>
                  setReviewPage((page) => Math.min(pageCount - 1, page + 1))
                }
                disabled={reviewPage === pageCount - 1}
                aria-label="Next reviews"
                className="w-9 h-9 rounded-full border border-[#D5DFEE] flex items-center justify-center text-[#041F49] hover:bg-[#041F49] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {showViewAll && (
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
            )}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            BOTTOM ROW: Customer Review Cards
           ════════════════════════════════════════════════════════════════ */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${compact ? "gap-4 lg:gap-6 mt-4 sm:mt-5" : "gap-6 lg:gap-8 mt-6 sm:mt-8"}`}>
          {visibleReviews.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl sm:rounded-3xl ${
                compact ? "p-4 sm:p-5" : "p-6 sm:p-7"
              } border border-[#E9EFF6] shadow-[0_4px_24px_-6px_rgba(4,31,73,0.06)] flex flex-col justify-between transition-all duration-300 hover:shadow-[0_8px_30px_-6px_rgba(4,31,73,0.12)] hover:-translate-y-1`}
            >
              {/* Card Top: 5 Gold Stars & Quote Mark Icon */}
              <div>
                <div className={`flex items-center justify-between ${compact ? "mb-2.5" : "mb-4"}`}>
                  <div className="flex text-[#F2B329] text-[15px] gap-0.5" aria-label={`${item.rating} stars rating`}>
                    {"★".repeat(item.rating)}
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

              {/* Card Footer: Customer Name and Industry */}
              <div
                className={`${
                  compact ? "pt-3.5 mt-3.5" : "pt-6 mt-6"
                } border-t border-gray-100 flex flex-col items-start gap-1`}
              >
                <span
                  className="text-[#041F49] text-[13.5px] font-semibold"
                  style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
                >
                  {item.author}
                </span>
                <span className="text-[#64748B] text-[12px]">{item.industry}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
