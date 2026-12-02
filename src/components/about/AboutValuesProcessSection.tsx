import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Layers,
  Leaf,
  Package,
  Printer,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";

const MATERIAL_CARDS = [
  {
    id: "paperboard",
    title: "Paperboard & Cardstock",
    description:
      "For folding cartons, food boxes, cosmetics boxes and custom inserts.",
    icon: Layers,
  },
  {
    id: "kraft",
    title: "Kraft Paperboard",
    description: "Natural kraft stock available in brown, white and black.",
    icon: Leaf,
  },
  {
    id: "corrugated",
    title: "Corrugated Board",
    description:
      "E-flute, B-flute and double wall options for mailers and shipping boxes.",
    icon: Package,
  },
  {
    id: "rigid",
    title: "Rigid Greyboard",
    description:
      "1.5 to 3 mm rigid board for magnetic, drawer and lid-and-base gift boxes.",
    icon: Box,
  },
  {
    id: "bags",
    title: "Paper Bags",
    description:
      "Custom paper bags crafted in kraft, art paper and greaseproof food paper.",
    icon: ShoppingBag,
  },
  {
    id: "food-grade",
    title: "Food-Grade Board",
    description:
      "Grease-resistant food packaging board manufactured with no added PFAS.",
    icon: ShieldCheck,
  },
] as const;

const ORDER_INCLUDES_ROWS = [
  {
    feature: "Minimum order",
    detail: "50 units, on every product",
  },
  {
    feature: "Free dieline",
    detail: "A flat template sized to your product",
  },
  {
    feature: "Free digital proof",
    detail: "You approve every panel before printing",
  },
  {
    feature: "Free printed sample",
    detail: "Hold it before the full run (you cover sample shipping)",
  },
  {
    feature: "Production time",
    detail: "8 to 10 business days after proof approval",
  },
  {
    feature: "Shipping",
    detail: "Free on every order, Australia-wide",
  },
  {
    feature: "Quote reply",
    detail: "Within 2 working hours, Monday to Friday",
  },
] as const;

export default function AboutValuesProcessSection() {
  return (
    <div
      className="w-full select-none"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      {/* ════════════════════════════════════════════════════════════════
          1. HOW WE MAKE YOUR PACKAGING (MATERIALS & PRINT METHODS)
         ════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="how-we-make-heading"
        className="w-full bg-white pt-4 pb-12 sm:pt-6 sm:pb-16 lg:pb-20"
      >
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center mb-8 sm:mb-10">
            <div className="text-[11px] font-bold uppercase tracking-[2.4px] text-[#041F49]/75 mb-2">
              MADE IN AUSTRALIA
            </div>
            <h2
              id="how-we-make-heading"
              className="text-[#041F49] font-extrabold text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-tight"
            >
              How We Make Your Packaging
            </h2>
            <p className="mt-3.5 text-[14px] sm:text-[15.5px] text-[#475569] font-light leading-[1.65]">
              Every box, bag and accessory is made in Australia. We produce in
              our own facility and work with a small group of Australian
              production partners for specialist work, so each job goes to the
              setup that suits it best.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {MATERIAL_CARDS.map((card) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.id}
                  className="rounded-2xl bg-[#FAF6F0] border border-[#F0E7DB] px-6 py-6 sm:py-7 text-left flex items-start gap-4 transition-shadow hover:shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#F0E7DB] flex items-center justify-center shrink-0">
                    <IconComp
                      className="w-5 h-5 text-[#B88B32] stroke-[1.8]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-[#041F49] mb-1">
                      {card.title}
                    </h3>
                    <p className="text-[13px] sm:text-[13.5px] text-[#475569] font-light leading-[1.55]">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Print Methods Strip */}
          <div className="mt-6 sm:mt-8 rounded-2xl border border-[#DCE4EF] bg-[#F4F7FB] px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#041F49] text-[#F2B329] flex items-center justify-center shrink-0">
              <Printer className="w-5 h-5 stroke-[1.8]" aria-hidden="true" />
            </div>
            <p className="text-[13.5px] sm:text-[14.5px] text-[#041F49] font-normal leading-[1.6]">
              We print digitally for short runs, offset for colour-critical work
              and flexo for simple large runs, with Pantone matching when your
              brand colours have to be exact.
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          2. WHAT EVERY ORDER INCLUDES (DARK NAVY SECTION)
         ════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="order-includes-heading"
        className="w-full bg-[#041F49] text-white py-12 sm:py-16 lg:py-20"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Intro Block */}
            <div className="lg:col-span-5">
              <div className="text-[11px] font-bold uppercase tracking-[2.4px] text-[#F2B329] mb-2">
                EVERY ORDER STANDARD
              </div>

              <h2
                id="order-includes-heading"
                className="text-white font-extrabold text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.12] tracking-tight"
              >
                What Every Order Includes
              </h2>

              <p className="mt-3.5 text-[14px] sm:text-[15px] text-white/80 font-light leading-relaxed max-w-[400px]">
                No hidden setup fees or forced high volumes — whether you need
                50 test boxes or a recurring rollout, every job receives the same
                in-house checks before print.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/get-a-quote"
                  className="group inline-flex items-center gap-2 bg-[#F2B329] hover:bg-[#e3a51f] text-[#041F49] font-bold text-[12.5px] sm:text-[13px] px-6 py-3 rounded-full shadow-sm transition-all active:scale-95"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.2] transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/how-to-order"
                  className="inline-flex items-center justify-center border border-white/30 hover:border-white text-white font-medium text-[12.5px] sm:text-[13px] px-5 py-3 rounded-full hover:bg-white/10 transition-all"
                >
                  <span>How to Order</span>
                </Link>
              </div>
            </div>

            {/* Right Specification Table */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/15 bg-white/[0.06]">
                      <th
                        scope="col"
                        className="px-4 py-3.5 sm:px-6 text-[11px] sm:text-xs font-bold uppercase tracking-[1.8px] text-[#F2B329] w-[38%] sm:w-[36%]"
                      >
                        What you get
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3.5 sm:px-6 text-[11px] sm:text-xs font-bold uppercase tracking-[1.8px] text-[#F2B329]"
                      >
                        Detail
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {ORDER_INCLUDES_ROWS.map((row) => (
                      <tr
                        key={row.feature}
                        className="hover:bg-white/[0.04] transition-colors"
                      >
                        <td className="px-4 py-3.5 sm:px-6 text-[13px] sm:text-[14.5px] font-semibold text-white align-top">
                          <span className="inline-flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-[#F2B329] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{row.feature}</span>
                          </span>
                        </td>
                        <td className="px-4 py-3.5 sm:px-6 text-[13px] sm:text-[14.5px] text-white/85 font-light leading-snug align-top">
                          {row.detail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
