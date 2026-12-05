import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const AUDIENCE_TIERS = [
  {
    lead: "Startups and small businesses:",
    detail: "a 50-box minimum, so you don\u2019t tie up cash in stock you can\u2019t use.",
  },
  {
    lead: "Growing brands:",
    detail: "the same colours on every reorder, with your dieline and artwork kept on file.",
  },
  {
    lead: "Enterprise and wholesale:",
    detail: "runs into the tens of thousands, with scheduled deliveries.",
  },
] as const;

/**
 * BusinessAudienceSection
 * Homepage editorial showcase positioned between ProductTypesSection and QuoteFormSection:
 * "Custom Printed Boxes for Small Businesses, Brands and Entrepreneurs"
 */
export const BusinessAudienceSection: React.FC = () => {
  return (
    <section
      id="custom-boxes-for-businesses"
      aria-labelledby="business-audience-heading"
      className="w-full bg-white py-14 sm:py-18 lg:py-24 relative z-10"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Branded ACB Box Trio Visual */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[730/629] rounded-xl sm:rounded-2xl overflow-hidden bg-[#DFC3AB] border border-[#E5EBF5] shadow-[0_18px_40px_-16px_rgba(4,31,73,0.16)]">
              <Image
                src="/images/home/custom-printed-boxes-businesses.webp"
                alt="Custom printed mailer box, retail carton, and gift box by Australian Custom Boxes"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Editorial Copy & Bulleted Segments */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h2
              id="business-audience-heading"
              className="text-[26px] sm:text-[32px] lg:text-[36px] xl:text-[40px] font-bold tracking-[-0.025em] leading-[1.14] text-[#041F49] mb-5"
              style={{ fontFamily: "var(--font-archivo), 'Archivo', sans-serif" }}
            >
              Custom Printed Boxes for
              <br className="hidden sm:inline" />{" "}
              Small Businesses,
              <br className="hidden sm:inline" />{" "}
              <span className="text-[#6B7A90]">Brands and Entrepreneurs</span>
            </h2>

            <div className="space-y-4 text-[14px] sm:text-[15px] text-[#334155] leading-[1.65] font-normal max-w-[580px]">
              <p>
                Whether you&apos;re launching your first product or restocking for a national
                retailer, our custom printed boxes are made to fit how you sell. Start with just
                50 boxes to test a design, then scale to thousands with the same print quality
                and a lower price per box.
              </p>

              <p>
                Every order is sized to your product, printed with your logo and shipped free
                anywhere in Australia, from a Sydney skincare startup to a Perth bakery chain.
              </p>
            </div>

            <ul className="mt-5 space-y-2.5 text-[14px] sm:text-[15px] text-[#334155] leading-[1.6] max-w-[560px]">
              {AUDIENCE_TIERS.map((tier) => (
                <li key={tier.lead} className="flex items-start gap-2.5">
                  <span
                    className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[#041F49] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-bold text-[#041F49]">{tier.lead}</strong>{" "}
                    {tier.detail}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/get-a-quote"
              className="mt-6 inline-flex items-center gap-2 text-[14px] sm:text-[14.5px] font-bold text-[#041F49] border-b-[1.5px] border-[#041F49] pb-1 hover:text-[#986400] hover:border-[#986400] transition-colors group"
            >
              <span>Get a free quote</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessAudienceSection;
