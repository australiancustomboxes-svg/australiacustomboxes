import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PRINTING_COMPARISON = [
  {
    feature: "Best for",
    digital: "50 to about 500 boxes, several designs, seasonal runs",
    offset: "Larger wholesale runs",
  },
  {
    feature: "Colour",
    digital: "Full colour CMYK, photos and gradients",
    offset: "CMYK plus Pantone matching for exact brand colours",
  },
  {
    feature: "Setup",
    digital: "No plates, so setup costs stay low",
    offset: "Plates cost more up front, then the price per box drops fast",
  },
] as const;

/**
 * LogoPrintingSection
 * Homepage editorial section positioned between QuoteCtaSection and CustomisationSection:
 * "Design Your Custom Boxes With Logo Printing"
 */
export const LogoPrintingSection: React.FC = () => {
  return (
    <section
      id="logo-printing"
      aria-labelledby="logo-printing-heading"
      className="w-full bg-white py-10 sm:py-12 lg:py-14 relative z-10"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-14 items-center">
          {/* Left Column: Multi-Colour Printing Press Visual */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[730/629] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F4F7FB] border border-[#E5EBF5] shadow-[0_18px_40px_-16px_rgba(4,31,73,0.16)]">
              <Image
                src="/images/home/logo-printing-press.webp"
                alt="Multi-colour printing press producing custom logo-printed Australian Custom Boxes sheets"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Headline, Copy, Digital vs Offset Table & Sample CTA */}
          <div className="lg:col-span-6 flex flex-col items-start min-w-0">
            <h2
              id="logo-printing-heading"
              className="text-[26px] sm:text-[32px] lg:text-[36px] xl:text-[40px] font-bold tracking-[-0.025em] leading-[1.14] text-[#041F49] mb-4"
              style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
            >
              Design Your Custom Boxes
              <br />
              <span className="text-[#6B7A90]">With Logo Printing</span>
            </h2>

            <p className="text-[14px] sm:text-[15px] text-[#334155] leading-[1.6] font-normal max-w-[580px]">
              Your logo is the first thing customers see, so we print it sharp on every panel of
              the box. We pick the print method that suits your order size, so you don&apos;t pay
              for setup you don&apos;t need.
            </p>

            {/* Digital vs Offset Comparison Table */}
            <div className="w-full mt-5 rounded-xl border border-[#E5EBF5] overflow-hidden bg-white shadow-[0_4px_16px_-8px_rgba(4,31,73,0.08)]">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E5EBF5] divide-x divide-[#EEF2F7]">
                    <th className="w-[74px] sm:w-[96px] py-2.5 px-3 sm:px-4 text-[11.5px] sm:text-[13px] font-bold text-[#041F49]">
                      <span className="sr-only">Attribute</span>
                    </th>
                    <th className="py-2.5 px-3 sm:px-4 text-[11.5px] sm:text-[13px] font-bold text-[#041F49]">
                      Digital printing
                    </th>
                    <th className="py-2.5 px-3 sm:px-4 text-[11.5px] sm:text-[13px] font-bold text-[#041F49]">
                      Offset printing
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F7]">
                  {PRINTING_COMPARISON.map((row) => (
                    <tr key={row.feature} className="divide-x divide-[#EEF2F7] align-top">
                      <th
                        scope="row"
                        className="py-2.5 sm:py-3 px-3 sm:px-4 text-[11.5px] sm:text-[13px] font-bold text-[#041F49] bg-[#FAFBFD]"
                      >
                        {row.feature}
                      </th>
                      <td className="py-2.5 sm:py-3 px-3 sm:px-4 text-[11.5px] sm:text-[13px] text-[#334155] leading-[1.5]">
                        {row.digital}
                      </td>
                      <td className="py-2.5 sm:py-3 px-3 sm:px-4 text-[11.5px] sm:text-[13px] text-[#334155] leading-[1.5]">
                        {row.offset}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-[13.5px] sm:text-[14.5px] text-[#334155] leading-[1.6] font-normal max-w-[560px]">
              Not a designer? Our team turns your logo and ideas into print-ready artwork, with a
              free dieline and 3D mockup, at no extra cost.
            </p>

            <Link
              href="/free-sample"
              className="mt-5 inline-flex items-center gap-2 text-[14px] sm:text-[14.5px] font-bold text-[#041F49] border-b-[1.5px] border-[#041F49] pb-1 hover:text-[#986400] hover:border-[#986400] transition-colors group"
            >
              <span>Request a sample kit</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoPrintingSection;
