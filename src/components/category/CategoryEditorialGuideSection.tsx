"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import type { CategoryContentItem, CategoryGuideSection } from "@/config/categoryContentData";
import type { ProductItem } from "@/config/productsData";

interface CategoryEditorialGuideSectionProps {
  categoryContent: CategoryContentItem;
  products: ProductItem[];
}

const tabs = [
  { id: "description", label: "Description" },
  { id: "materials", label: "Materials" },
  { id: "how-it-works", label: "How it works" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
] as const;

type CategoryTab = (typeof tabs)[number]["id"];

function GuideSectionCard({ section }: { section: CategoryGuideSection }) {
  return (
    <article className="rounded-2xl border border-gray-200/80 bg-[#FAFBFD] p-5 sm:p-7 space-y-4">
      <h3 className="text-[#041F49] text-[18px] sm:text-[20px] font-bold tracking-tight">
        {section.heading}
      </h3>

      <div className="space-y-2.5 text-[13.5px] sm:text-[14.5px] text-[#556987] font-light leading-relaxed">
        {section.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {section.bullets && section.bullets.length > 0 && (
        <ul className="list-disc pl-5 space-y-2 text-[13.5px] text-[#556987]">
          {section.bullets.map((bullet, index) => (
            <li key={index}>{bullet}</li>
          ))}
        </ul>
      )}

      {section.table && (
        <div className="overflow-x-auto pt-1">
          <table className="w-full text-left border-collapse text-[12.5px] sm:text-[13px]">
            <thead>
              <tr className="border-b border-[#041F49]/15 text-[#041F49]">
                {section.table.headers.map((header, index) => (
                  <th key={index} className="py-2.5 px-3 font-bold whitespace-nowrap">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/70 text-[#556987]">
              {section.table.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="bg-white/60">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`py-2.5 px-3 align-top ${
                        cellIndex === 0 ? "font-semibold text-[#041F49]" : "font-light"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default function CategoryEditorialGuideSection({
  categoryContent,
  products,
}: CategoryEditorialGuideSectionProps) {
  const [activeTab, setActiveTab] = useState<CategoryTab>("description");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const displayTitle =
    categoryContent.title ||
    `Custom ${categoryContent.slug
      .replace(/^custom-/, "")
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")}`;
  const materialSections = categoryContent.guideSections.filter((section) =>
    /material|board|paper|kraft|flute|gsm|finish|print|ink|substrate|coating|laminat/i.test(
      section.heading
    )
  );

  const reviewCount = products.reduce((total, product) => total + product.reviewsCount, 0);
  const weightedRating =
    reviewCount > 0
      ? products.reduce(
          (total, product) => total + product.rating * product.reviewsCount,
          0
        ) / reviewCount
      : 0;

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    handleTabSelect(tabs[nextIndex].id);
    event.currentTarget.parentElement
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]
      ?.focus();
  };

  const handleTabSelect = (tab: CategoryTab) => {
    setActiveTab(tab);
    const targetId =
      tab === "how-it-works" ? "how-it-works" : tab === "faq" ? "faq" : null;
    if (targetId) {
      requestAnimationFrame(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  const tabPanel = (() => {
    switch (activeTab) {
      case "description":
        return (
          <div className="space-y-6">
            {categoryContent.guideSections.map((section, index) => (
              <GuideSectionCard key={index} section={section} />
            ))}
          </div>
        );
      case "materials":
        return (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#041F49]/10 bg-[#F4F7FB] p-5 sm:p-7">
              <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#041F49]/65">
                Materials for {displayTitle}
              </span>
              <p className="mt-3 text-[14px] sm:text-[15px] leading-relaxed text-[#556987]">
                {categoryContent.materialSummary}
              </p>
            </div>
            {materialSections.map((section, index) => (
              <GuideSectionCard key={index} section={section} />
            ))}
          </div>
        );
      case "how-it-works":
        return (
          <div className="space-y-5">
            <div className="rounded-2xl border border-gray-200/80 bg-[#FAFBFD] p-5 sm:p-7">
              <h3 className="text-[#041F49] text-[18px] sm:text-[20px] font-bold tracking-tight">
                From first details to finished boxes
              </h3>
              <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#556987] leading-relaxed">
                Each order is planned around your product, the box construction and the
                quantities you need.
              </p>
            </div>
            {[
              {
                title: "Share your requirements",
                description:
                  "Tell us what you are packaging, the approximate dimensions and your required quantity.",
              },
              {
                title: "Choose your construction",
                description: categoryContent.materialSummary,
              },
              {
                title: "Review your proof",
                description:
                  "Check the dieline and digital proof before approving your artwork for production.",
              },
              {
                title: "Production begins",
                description: `The minimum order is ${categoryContent.minOrder}, with a typical production time of ${categoryContent.leadTime} after proof approval.`,
              },
            ].map((step, index) => (
              <article
                key={step.title}
                className="flex gap-4 rounded-xl border border-gray-200/80 bg-white p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#041F49] text-[12px] font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[15px] font-bold text-[#041F49]">{step.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#556987]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        );
      case "reviews":
        return (
          <div className="space-y-5">
            <div className="flex flex-col gap-3 rounded-2xl border border-gray-200/80 bg-[#FAFBFD] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#041F49]/65">
                  Ratings across {products.length} {products.length === 1 ? "style" : "styles"}
                </span>
                <div className="mt-2 flex items-center gap-2">
                  <Star className="h-5 w-5 fill-[#F2B329] text-[#F2B329]" />
                  <strong className="text-[26px] leading-none text-[#041F49]">
                    {reviewCount > 0 ? weightedRating.toFixed(1) : "—"}
                  </strong>
                </div>
              </div>
              <p className="text-[13.5px] text-[#556987]">
                {reviewCount.toLocaleString()} product ratings
              </p>
            </div>

            {products.length > 0 ? (
              <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-5">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <Link
                      href={`/product/${product.slug}`}
                      className="text-[13.5px] font-semibold text-[#041F49] hover:text-[#B18D46]"
                    >
                      {product.title}
                    </Link>
                    <span className="flex shrink-0 items-center gap-1.5 text-[12.5px] text-[#556987]">
                      <Star className="h-3.5 w-3.5 fill-[#F2B329] text-[#F2B329]" />
                      <strong className="text-[#041F49]">{product.rating.toFixed(1)}</strong>
                      ({product.reviewsCount})
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-gray-200 bg-white p-5 text-[13.5px] text-[#556987]">
                Product ratings will appear here when available.
              </p>
            )}
          </div>
        );
      case "faq":
        return (
          <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-5 sm:px-7">
            {categoryContent.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[14px] sm:text-[15px] font-bold text-[#041F49]">
                      {faq.question}
                    </span>
                    <span className="text-xl leading-none text-[#B18D46]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-[13.5px] leading-relaxed text-[#556987]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        );
    }
  })();

  return (
    <section
      className="w-full border-b border-gray-100 bg-white py-8 sm:py-10"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div
          role="tablist"
          aria-label={`${displayTitle} information`}
          className="mb-8 flex gap-6 overflow-x-auto border-b border-gray-200 sm:gap-9"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              id={`category-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="category-tabpanel"
              tabIndex={activeTab === tab.id ? 0 : -1}
              onClick={() => handleTabSelect(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`shrink-0 border-b-2 px-0.5 pb-3 text-[11px] sm:text-[12px] font-bold uppercase tracking-[1.4px] transition-colors ${
                activeTab === tab.id
                  ? "border-[#F2B329] text-[#041F49]"
                  : "border-transparent text-[#64748B] hover:text-[#041F49]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-4 lg:col-span-4 lg:sticky lg:top-24">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F2B329]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                AT A GLANCE
              </span>
            </div>

            <h2 className="text-[28px] font-semibold leading-[1.15] tracking-tight text-[#041F49] sm:text-[34px]">
              {displayTitle}{" "}
              <span
                className="font-normal italic text-[#B18D46]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Spec Guide.
              </span>
            </h2>

            <p className="text-[13.5px] font-light leading-relaxed text-[#556987] sm:text-[14.5px]">
              {categoryContent.atAGlance}
            </p>

            <div className="space-y-2 rounded-xl border border-[#041F49]/10 bg-[#F4F7FB] p-4 text-[12.5px]">
              <div className="flex justify-between gap-3">
                <span className="text-[#64748B]">Minimum order</span>
                <strong className="font-semibold text-[#041F49]">{categoryContent.minOrder}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#64748B]">Production time</span>
                <strong className="font-semibold text-[#041F49]">{categoryContent.leadTime}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#64748B]">From (1,000+ / 50u)</span>
                <strong className="font-semibold text-[#041F49]">
                  {categoryContent.startingPrice} / {categoryContent.starting50Total}
                </strong>
              </div>
              <div className="border-t border-[#041F49]/10 pt-2 text-[12px] leading-snug text-[#556987]">
                {categoryContent.materialSummary}
              </div>
            </div>

            <Link
              href="#get-a-quote"
              className="group inline-flex items-center gap-1.5 text-[13px] font-bold text-[#041F49] underline decoration-2 underline-offset-4 transition-colors hover:text-[#B18D46] hover:decoration-[#B18D46]"
            >
              <span>Request a free dieline &amp; sample</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div
            id="category-tabpanel"
            role="tabpanel"
            aria-labelledby={`category-tab-${activeTab}`}
            tabIndex={0}
            className="max-h-[580px] overflow-y-auto pr-2 [scrollbar-color:#F2B329_#F4F7FB] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#F4F7FB] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#F2B329] lg:col-span-8"
          >
            {tabPanel}
          </div>
        </div>
      </div>
    </section>
  );
}
