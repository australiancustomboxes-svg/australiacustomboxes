"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryContentItem, CategoryGuideSection } from "@/config/categoryContentData";
import LinkedText from "@/components/shared/LinkedText";

interface CategoryEditorialGuideSectionProps {
  categoryContent: CategoryContentItem;
}

const tabs = [
  { id: "description", label: "Description" },
  { id: "materials", label: "Materials" },
  { id: "how-it-works", label: "How it works" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
] as const;

type CategoryTab = (typeof tabs)[number]["id"];

const tabTargets: Record<CategoryTab, string> = {
  description: "category-description",
  materials: "materials",
  "how-it-works": "how-it-works",
  reviews: "reviews",
  faq: "faq",
};

/** Pixels covered at the top of the viewport: sticky header (mobile) + tabs bar. */
function getStickyOffset(bar: HTMLElement | null) {
  if (!bar) return 0;
  return (parseFloat(window.getComputedStyle(bar).top) || 0) + bar.offsetHeight;
}

/**
 * Sticky tabs bar for category pages. The page renders it in a wrapper that also
 * holds every section it links to, so it stays pinned while those are on screen
 * and highlights the one being read.
 */
export function CategoryInfoTabsBar({ title }: { title: string }) {
  const [activeTab, setActiveTab] = useState<CategoryTab>("description");
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = getStickyOffset(barRef.current) + 12;
      let current: CategoryTab = "description";
      for (const tab of tabs) {
        const el = document.getElementById(tabTargets[tab.id]);
        if (el && el.getBoundingClientRect().top <= line) current = tab.id;
      }
      setActiveTab(current);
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
  }, []);

  return (
    <>
      <div className="h-5 bg-white sm:h-7" aria-hidden="true" />
      <div
        ref={barRef}
        className="sticky top-[56px] z-30 bg-white pt-3 sm:top-[64px] lg:top-0"
        style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
      >
        <div className="site-container">
          <nav
            aria-label={`${title} information`}
            className="flex gap-6 overflow-x-auto border-b border-gray-200 sm:gap-9"
          >
            {tabs.map((tab) => (
              <a
                key={tab.id}
                href={`#${tabTargets[tab.id]}`}
                aria-current={activeTab === tab.id ? "location" : undefined}
                onClick={(event) => {
                  const target = document.getElementById(tabTargets[tab.id]);
                  if (!target) return;
                  event.preventDefault();
                  setActiveTab(tab.id);
                  window.scrollTo({
                    top:
                      target.getBoundingClientRect().top +
                      window.scrollY -
                      getStickyOffset(barRef.current),
                    behavior: "smooth",
                  });
                }}
                className={`shrink-0 border-b-2 px-0.5 pb-3 text-[11px] sm:text-[12px] font-bold uppercase tracking-[1.4px] transition-colors ${
                  activeTab === tab.id
                    ? "border-[#F2B329] text-[#041F49]"
                    : "border-transparent text-[#64748B] hover:text-[#041F49]"
                }`}
              >
                {tab.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}

function GuideSectionCard({ section }: { section: CategoryGuideSection }) {
  const tableAfter =
    section.table && typeof section.tableAfter === "number" ? section.tableAfter : null;
  const tableBlock = section.table ? (
      <div className="overflow-x-auto pt-1">
        <table className="w-full text-left border-collapse text-[12.5px] sm:text-[13px]">
          <thead>
            <tr className="border-b border-[#041F49]/15 text-[#041F49]">
              {section.table.headers.map((header, index) => (
                <th key={index} className="py-2.5 px-3 font-bold whitespace-nowrap">
                  <LinkedText text={header} />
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
                    <LinkedText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  ) : null;

  return (
    <article className="rounded-2xl border border-gray-200/80 bg-[#FAFBFD] p-5 sm:p-7 space-y-4">
      <h2 className="text-[#041F49] text-[18px] sm:text-[20px] font-bold tracking-tight">
        {section.heading}
      </h2>

      <div className="space-y-2.5 text-[13.5px] sm:text-[14.5px] text-[#556987] font-light leading-relaxed">
        {section.paragraphs.map((paragraph, index) => (
          <React.Fragment key={index}>
            {tableAfter === index && tableBlock}
            <p><LinkedText text={paragraph} /></p>
          </React.Fragment>
        ))}
        {tableAfter !== null && tableAfter >= section.paragraphs.length && tableBlock}
      </div>

      {section.bullets && section.bullets.length > 0 && (
        <ul className="list-disc pl-5 space-y-2 text-[13.5px] text-[#556987]">
          {section.bullets.map((bullet, index) => (
            <li key={index}><LinkedText text={bullet} /></li>
          ))}
        </ul>
      )}

      {tableAfter === null && tableBlock}
    </article>
  );
}

export default function CategoryEditorialGuideSection({
  categoryContent,
}: CategoryEditorialGuideSectionProps) {
  const displayTitle =
    categoryContent.title ||
    `Custom ${categoryContent.slug
      .replace(/^custom-/, "")
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")}`;
  return (
    <section
      id="category-description"
      className="w-full scroll-mt-24 border-b border-gray-100 bg-white pt-8 pb-8 sm:pb-10"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-4 lg:col-span-4 lg:sticky lg:top-24">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F2B329]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                AT A GLANCE
              </span>
            </div>

            <h3 className="text-[28px] font-semibold leading-[1.15] tracking-tight text-[#041F49] sm:text-[34px]">
              {displayTitle}{" "}
              <span
                className="font-normal italic text-[#F2B329]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Spec Guide.
              </span>
            </h3>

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

          <div className="max-h-[580px] overflow-y-auto pr-2 [scrollbar-color:#F2B329_#F4F7FB] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#F4F7FB] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#F2B329] lg:col-span-8">
            <div className="space-y-6">
              {categoryContent.guideSections.map((section, index) => (
                <GuideSectionCard key={index} section={section} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
