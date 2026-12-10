import React from "react";

const stats = [
  {
    number: "50",
    label: "Box minimum on every style",
  },
  {
    number: "2019",
    label: "Making boxes for Aussie brands since",
  },
  {
    number: "6–8",
    label: "Business days after design approval",
  },
  {
    number: "$0",
    label: "Design and 3D mockup",
  },
];

/**
 * WhyACBSection — "We don't just make boxes. We make brands look better."
 * Blueprint:
 *  • Section Eyebrow: Diamond icon + "WHY AUSTRALIAN CUSTOM BOXES"
 *  • Headline: "We don't just make boxes. We make brands look better." (look better. in italic gold)
 *  • Intro paragraph
 *  • 4 Stats metrics with vertical divider lines
 */
export const WhyACBSection: React.FC = () => {
  return (
    <section
      id="why-acb"
      aria-labelledby="why-acb-heading"
      className="w-full bg-white py-10 sm:py-14 lg:py-16 relative z-10"
    >
      <div className="site-container">
        {/* ════════════════════════════════════════════════════════════════
            1. Top Section: Left (Headline) + Right (Intro + Stats)
           ════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Eyebrow + Headline */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3.5 select-none">
              <div
                className="w-[7px] h-[7px] bg-[#F2B329] rotate-45 flex-shrink-0"
                aria-hidden="true"
              />
              <span
                className="text-[11.5px] font-semibold uppercase tracking-[2.765px] text-[#082E63]/70"
                style={{
                  fontFamily:
                    "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                }}
              >
                WHY AUSTRALIAN CUSTOM BOXES
              </span>
            </div>

            {/* Headline */}
            <h2
              id="why-acb-heading"
              className="font-light text-[#041F49] leading-[1.08]"
              style={{
                fontFamily:
                  "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                fontSize: "clamp(32px, 3.8vw, 56px)",
                letterSpacing: "-1.5px",
                fontWeight: 300,
              }}
            >
              We don&apos;t just make
              <br />
              boxes. We make
              <br />
              brands{" "}
              <span
                className="italic text-[#B5882D]"
                style={{
                  fontFamily:
                    "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                  fontWeight: 300,
                }}
              >
                look better.
              </span>
            </h2>
          </div>

          {/* Right Column: Paragraph + 4-col Stats */}
          <div className="lg:col-span-6 flex flex-col justify-between pt-1">
            {/* Paragraph */}
            <p
              className="text-[#4A5568] text-[15px] sm:text-[16px] leading-[1.65] mb-8 lg:mb-10"
              style={{
                fontFamily:
                  "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
              }}
            >
              We&apos;ve made custom packaging boxes with logo printing for
              Australian businesses since 2019. Start small with a 50-box
              minimum, then reorder with the same print quality and lower unit
              prices as your volumes grow.
            </p>

            {/* Horizontal Divider Line above Stats */}
            <div className="w-full border-t border-[#D5DFEE] mb-6 sm:mb-8" />

            {/* 4 Stats Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col ${
                    idx !== 0 ? "sm:border-l sm:border-[#D5DFEE] sm:pl-4 xl:sm:pl-6" : ""
                  }`}
                >
                  <span
                    className="font-light text-[#041F49] leading-none mb-2"
                    style={{
                      fontFamily:
                        "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                      fontSize: "clamp(30px, 2.6vw, 42px)",
                      fontWeight: 300,
                    }}
                  >
                    {stat.number}
                  </span>
                  <span
                    className="text-[#4A5568] text-[12px] sm:text-[12.5px] leading-[1.35]"
                    style={{
                      fontFamily:
                        "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyACBSection;
