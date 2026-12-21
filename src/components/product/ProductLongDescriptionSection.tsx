"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductItem, ProductDescriptionSection } from "@/config/productsData";
import type { ProductContentDoc, ProductContentTable } from "@/config/productContentData";
import LinkedText from "@/components/shared/LinkedText";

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

function ContentTable({ table }: { table: ProductContentTable }) {
  const [header, ...body] = table.rows;
  if (!header) return null;
  return (
    <div className="overflow-x-auto rounded-lg border border-[#E5EBF5] bg-white">
      <table className="w-full min-w-[420px] border-collapse text-left text-[11.5px] leading-[1.5] sm:text-[12.5px]">
        <thead>
          <tr className="border-b border-[#041F49]/15 bg-[#F4F7FB] text-[#041F49]">
            {header.map((cell, cIdx) => (
              <th key={cIdx} scope="col" className="px-3 py-2 align-bottom font-bold">
                <LinkedText text={cell} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5EBF5]">
          {body.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-3 py-2 align-top ${
                    cIdx === 0 ? "font-semibold text-[#041F49]" : "text-[#334155]"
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
  );
}

function renderTablesAt(tables: ProductContentTable[] | undefined, position: number) {
  if (!tables) return null;
  return tables
    .filter((table) => table.after === position)
    .map((table, tIdx) => <ContentTable key={`t-${position}-${tIdx}`} table={table} />);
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

  const sizeSpec = contentDoc?.specRows.find((row) => /^(custom )?size$/i.test(row.label));

  return (
    <section
      id="description"
      aria-label={`${product.title} detailed description`}
      className="w-full scroll-mt-24 bg-white py-7 sm:py-9 lg:py-11 select-none"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-4 sm:gap-6 lg:grid-cols-12">
          <aside className="space-y-3 lg:col-span-4">
            <div className="rounded-xl border border-[#E5EBF5] bg-white p-4 shadow-sm sm:p-5">
              <h2 className="mb-3 text-[15px] font-bold tracking-tight text-[#041F49] sm:text-[17px]">
                Build as Per Your Specification
              </h2>
              <dl className="divide-y divide-[#E5EBF5]">
                <div className="py-2">
                  <dt className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#041F49]">
                    Custom Size
                  </dt>
                  <dd className="mt-0.5 text-[11px] leading-relaxed text-[#64748B]">
                    {sizeSpec?.value || "Sized to your product dimensions"}
                  </dd>
                </div>
                <div className="py-2">
                  <dt className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#041F49]">
                    Material
                  </dt>
                  <dd className="mt-0.5 text-[11px] leading-relaxed text-[#64748B]">
                    {product.material}
                  </dd>
                </div>
                <div className="py-2">
                  <dt className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#041F49]">
                    Turnaround Time
                  </dt>
                  <dd className="mt-0.5 text-[11px] leading-relaxed text-[#64748B]">
                    {product.leadTime}
                  </dd>
                </div>
                <div className="pt-2">
                  <dt className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#041F49]">
                    Minimum Order
                  </dt>
                  <dd className="mt-0.5 text-[11px] leading-relaxed text-[#64748B]">
                    Starting from {product.minQty}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-[#E5EBF5] bg-[#F4F7FB] p-4">
              <p className="text-[12px] font-semibold text-[#041F49]">
                Not sure what you need?
              </p>
              <Link
                href="/contact-us"
                className="group mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#041F49] underline decoration-1 underline-offset-2 hover:text-[#986400]"
              >
                Talk to our team
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-8">
            <div className="relative flex items-stretch gap-2 sm:gap-3">
              <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="max-h-[300px] flex-1 space-y-6 overflow-y-auto rounded-xl border border-[#E5EBF5] bg-[#FAFBFD] p-4 pr-3 sm:max-h-[330px] sm:space-y-7 sm:p-5 sm:pr-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              >
                {sections.map((sec, idx) => (
                  <div key={`${sec.headingNormal}-${idx}`}>
                    <h2
                      className="mb-2.5 text-[22px] leading-[1.15] tracking-[-0.02em] text-[#041F49] sm:mb-3 sm:text-[26px] lg:text-[30px]"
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
                      className="space-y-2.5 text-[12.5px] leading-[1.62] text-[#334155] sm:text-[13.5px]"
                      style={{ fontWeight: 300 }}
                    >
                      {sec.paragraphs.map((para, pIdx) => (
                        <React.Fragment key={pIdx}>
                          {renderTablesAt(sec.tables, pIdx)}
                          <p><LinkedText text={para} /></p>
                        </React.Fragment>
                      ))}
                      {renderTablesAt(sec.tables, sec.paragraphs.length)}
                    </div>
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="relative w-[3px] shrink-0 overflow-hidden rounded-full bg-[#E2E8F0]"
              >
                <div
                  className="absolute left-0 w-full rounded-full bg-[#94A3B8] transition-all duration-150 ease-out"
                  style={{
                    height: "18%",
                    top: `${scrollProgress * 82}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
