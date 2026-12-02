import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Box, Calendar, Truck } from "lucide-react";

const STATS_ITEMS = [
  {
    id: "founded",
    value: "Since 2019",
    label: "Founded in Melbourne",
    icon: "calendar",
  },
  {
    id: "minimum",
    value: "50 Units",
    label: "Minimum Order",
    icon: "box",
  },
  {
    id: "turnaround",
    value: "8–10 Days",
    label: "After Proof Approval",
    icon: "award",
  },
  {
    id: "shipping",
    value: "100% Free",
    label: "Australia-Wide Shipping",
    icon: "truck",
  },
] as const;

function StatIcon({ type }: { type: (typeof STATS_ITEMS)[number]["icon"] }) {
  if (type === "calendar") {
    return <Calendar className="w-7 h-7 sm:w-8 sm:h-8 text-[#F2B329] stroke-[1.6]" aria-hidden="true" />;
  }
  if (type === "box") {
    return <Box className="w-7 h-7 sm:w-8 sm:h-8 text-[#F2B329] stroke-[1.6]" aria-hidden="true" />;
  }
  if (type === "award") {
    return <Award className="w-7 h-7 sm:w-8 sm:h-8 text-[#F2B329] stroke-[1.6]" aria-hidden="true" />;
  }
  return <Truck className="w-7 h-7 sm:w-8 sm:h-8 text-[#F2B329] stroke-[1.6]" aria-hidden="true" />;
}

export default function AboutStoryStatsSection() {
  return (
    <section
      id="about-story"
      aria-labelledby="our-story-heading"
      className="w-full bg-white py-12 sm:py-16 lg:py-20 scroll-mt-16 select-none"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        {/* ══════════════════════════════════════════════════════════════
            TOP ROW: WE STARTED WITH THE SHOPS AROUND US + STUDIO PHOTOGRAPH
           ══════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="text-[11px] font-bold uppercase tracking-[2.4px] text-[#041F49]/75 mb-2.5">
              OUR STORY · MELBOURNE 2019
            </div>

            <h2
              id="our-story-heading"
              className="text-[#041F49] font-extrabold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.12] tracking-tight"
            >
              We Started With the Shops Around Us
            </h2>

            <div className="mt-4 space-y-3.5 text-[14px] sm:text-[15px] text-[#475569] leading-[1.65] font-light">
              <p>
                Australian Custom Boxes began in Melbourne in 2019, making
                packaging for the businesses around us: cafes that needed burger
                and pastry boxes, bakeries that needed cake and cupcake boxes,
                retail shops, online brands shipping their first orders, and
                corporate teams putting together event gifts.
              </p>
              <p>
                Most of those customers had the same problem. Overseas suppliers
                wanted 500 or 1,000 boxes before they&apos;d print anything, and
                the boxes took weeks to arrive. A new bakery or a brand testing
                a product doesn&apos;t need 1,000 boxes. It needs 50 that fit
                properly and arrive on time.
              </p>
              <p className="font-medium text-[#041F49]">
                So that&apos;s what we built the business around: short runs,
                made locally, sized to the product.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_14px_38px_-10px_rgba(4,31,73,0.14)] bg-[#E7D3BD]">
              <Image
                src="/images/about/acb-story-boxes.webp"
                alt="Australian Custom Boxes studio scene featuring custom navy and kraft packaging boxes"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* From Local Orders to Australia-Wide card right below photo on desktop/mobile */}
            <div className="mt-6 rounded-2xl border border-[#F0E7DB] bg-[#FAF6F0] p-6 sm:p-7">
              <h3 className="text-[18px] sm:text-[20px] font-bold text-[#041F49] tracking-tight">
                From Local Orders to Australia-Wide
              </h3>
              <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] text-[#475569] leading-[1.65] font-light">
                For our first years, work came through word of mouth across
                Melbourne. Customers came back for reorders, then sent their
                friends and suppliers. In 2026 we brought the business online so
                brands outside Victoria could order the same way our local
                customers always have. Today we make packaging for businesses
                across every state and territory, and every order ships free
                anywhere in Australia.
              </p>
              <div className="mt-4">
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center gap-2 bg-[#F2B329] hover:bg-[#e3a51f] text-[#041F49] font-bold text-[12.5px] sm:text-[13px] px-5 py-2.5 rounded-full shadow-sm transition-all active:scale-95"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.2] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════
            BOTTOM DARK NAVY STATS BAR
           ══════════════════════════════════════════════════════════════ */}
        <div className="mt-10 sm:mt-14 lg:mt-16 rounded-2xl bg-[#041F49] text-white px-4 py-7 sm:px-8 sm:py-9 shadow-[0_16px_44px_-12px_rgba(4,31,73,0.28)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 lg:gap-y-0 lg:divide-x lg:divide-white/15">
            {STATS_ITEMS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col items-center justify-center text-center px-3 sm:px-5"
              >
                <div className="mb-2.5 flex items-center justify-center">
                  <StatIcon type={stat.icon} />
                </div>
                <div className="text-[24px] sm:text-[28px] lg:text-[32px] font-bold text-white leading-tight tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-1 text-[12px] sm:text-[13px] text-white/80 font-light">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
