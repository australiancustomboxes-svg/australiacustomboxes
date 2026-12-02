import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CategoryContentItem } from "@/config/categoryContentData";

interface CategoryEditorialGuideSectionProps {
  categoryContent: CategoryContentItem;
}

export default function CategoryEditorialGuideSection({
  categoryContent,
}: CategoryEditorialGuideSectionProps) {
  if (!categoryContent.guideSections?.length) return null;

  return (
    <section
      className="w-full bg-white py-12 sm:py-16 border-b border-gray-100"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Sticky left overview column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[2.6px] text-[#041F49]/70">
                AT A GLANCE
              </span>
            </div>

            <h2 className="text-[#041F49] tracking-tight text-[28px] sm:text-[34px] font-semibold leading-[1.15]">
              {categoryContent.title}{" "}
              <span
                className="text-[#B18D46] italic font-normal"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Spec Guide.
              </span>
            </h2>

            <p className="text-[13.5px] sm:text-[14.5px] text-[#556987] font-light leading-relaxed">
              {categoryContent.atAGlance}
            </p>

            <div className="rounded-xl bg-[#F4F7FB] border border-[#041F49]/10 p-4 space-y-2 text-[12.5px]">
              <div className="flex justify-between gap-3">
                <span className="text-[#64748B]">Minimum order</span>
                <strong className="text-[#041F49] font-semibold">{categoryContent.minOrder}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#64748B]">Production time</span>
                <strong className="text-[#041F49] font-semibold">{categoryContent.leadTime}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#64748B]">From (1,000+ / 50u)</span>
                <strong className="text-[#041F49] font-semibold">
                  {categoryContent.startingPrice} / {categoryContent.starting50Total}
                </strong>
              </div>
              <div className="pt-2 border-t border-[#041F49]/10 text-[#556987] text-[12px] leading-snug">
                {categoryContent.materialSummary}
              </div>
            </div>

            <Link
              href="/get-a-quote"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#041F49] underline decoration-2 underline-offset-4 hover:text-[#B18D46] hover:decoration-[#B18D46] transition-colors group"
            >
              <span>Request a free dieline &amp; sample</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right spec blocks & comparison tables (sleek scrollable panel) */}
          <div className="lg:col-span-8 max-h-[580px] overflow-y-auto pr-2 space-y-6">
            {categoryContent.guideSections.map((section, sIdx) => (
              <div
                key={sIdx}
                className="rounded-2xl border border-gray-200/80 bg-[#FAFBFD] p-5 sm:p-7 space-y-4"
              >
                <h3 className="text-[#041F49] text-[18px] sm:text-[20px] font-bold tracking-tight">
                  {section.heading}
                </h3>

                <div className="space-y-2.5 text-[13.5px] sm:text-[14.5px] text-[#556987] font-light leading-relaxed">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {section.table && (
                  <div className="overflow-x-auto pt-1">
                    <table className="w-full text-left border-collapse text-[12.5px] sm:text-[13px]">
                      <thead>
                        <tr className="border-b border-[#041F49]/15 text-[#041F49]">
                          {section.table.headers.map((head, hIdx) => (
                            <th key={hIdx} className="py-2.5 px-3 font-bold whitespace-nowrap">
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200/70 text-[#556987]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white/60">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 px-3 align-top ${
                                  cIdx === 0 ? "font-semibold text-[#041F49]" : "font-light"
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
