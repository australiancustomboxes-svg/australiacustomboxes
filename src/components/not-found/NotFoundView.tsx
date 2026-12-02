import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Layers,
  PackageSearch,
  Sparkles,
} from "lucide-react";
import ContactSocialPillBar from "@/components/shared/ContactSocialPillBar";

const HELPFUL_DESTINATIONS = [
  {
    href: "/custom-mailer-boxes",
    tag: "Popular Range",
    title: "Custom Mailer Boxes",
    description:
      "Printed corrugated e-commerce boxes made in Australia from 50 units.",
    icon: Box,
  },
  {
    href: "/custom-packaging",
    tag: "All Styles",
    title: "Explore Packaging Catalogue",
    description:
      "Browse food, bakery, candle, cosmetics, retail and rigid gift boxes.",
    icon: Layers,
  },
  {
    href: "/get-a-quote",
    tag: "Fast Reply",
    title: "Get a Free Custom Quote",
    description:
      "Send your product size & quantity — get pricing & free 3D mockup.",
    icon: Sparkles,
  },
] as const;

export default function NotFoundView() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative w-full bg-white pb-12 sm:pb-16 lg:pb-20 overflow-hidden"
    >
      {/* Full-Bleed Edge-to-Edge Studio Backdrop matching 404 box photography edges */}
      <div
        className="relative w-full pt-5 sm:pt-8"
        style={{
          background:
            "linear-gradient(90deg, #EFE6D3 0%, #EFE9DB 50%, #DBD4C2 100%)",
        }}
      >
        <div className="relative mx-auto w-full max-w-[880px] aspect-[16/9]">
          <Image
            src="/images/not-found/acb-404-boxes.jpg"
            alt="Open empty Australian Custom Boxes navy mailer box beside a kraft parcel with a 404 hang tag"
            fill
            priority
            sizes="(min-width: 1024px) 880px, 100vw"
            className="object-cover object-top"
            style={{
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
              maskImage:
                "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-8"
            style={{
              background:
                "linear-gradient(180deg, rgba(239,233,219,0.9) 0%, rgba(239,233,219,0) 100%)",
            }}
          />
        </div>

        {/* Full-Width Bottom Smooth Fade from Studio Surface into Pure White */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 lg:h-32"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.88) 65%, #FFFFFF 100%)",
          }}
        />
      </div>

      {/* Subtle Bottom-Corner Decorative Waves matching Thank You page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-32 sm:w-52 h-10 sm:h-14 bg-[#041F49] rounded-tr-[80px] opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-36 sm:w-56 h-10 sm:h-16 bg-[#F2B329] rounded-tl-[100px] opacity-90"
      />

      {/* Main 404 UI Components */}
      <div className="site-container relative z-10 -mt-12 sm:-mt-20 lg:-mt-24">
        <div className="mx-auto max-w-[820px] text-center">
          {/* 1. Big Bold Heading ("404 Not Found") */}
          <div className="relative inline-flex items-center justify-center">
            <h1
              id="not-found-heading"
              className="text-[42px] sm:text-[60px] lg:text-[70px] font-black tracking-[-0.03em] leading-none text-[#041F49] drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)]"
            >
              404 <span className="text-[#F2B329]">Not Found</span>
            </h1>

            {/* Gold Burst Rays */}
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="hidden sm:block absolute -top-3 -right-9 w-8 h-8 text-[#F2B329]"
              aria-hidden="true"
            >
              <path
                d="M6 16L18 6M11 22L27 16M13 29L25 27"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 2. Gold Status Pill Banner */}
          <div className="mt-5 flex justify-center">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F6CA65] via-[#F2B329] to-[#F6CA65] px-5 py-2.5 sm:px-7 sm:py-3 shadow-[0_12px_28px_-8px_rgba(242,179,41,0.55)]">
              <PackageSearch
                className="w-5 h-5 text-[#041F49] stroke-[2.2] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[13px] sm:text-[15.5px] font-bold text-[#041F49] tracking-tight">
                Oops! Looks like this packaging box is empty.
              </span>
            </div>
          </div>

          {/* 3. Helper Copy with Curved Gold Underline */}
          <p className="mt-5 sm:mt-6 mx-auto max-w-[540px] text-[15px] sm:text-[17px] leading-[1.6] text-[#334155] font-normal">
            The page you requested may have moved or packed elsewhere —
            let&apos;s help you find the right{" "}
            <span className="relative inline-block font-extrabold text-[#041F49] whitespace-nowrap">
              custom box.
              <svg
                viewBox="0 0 150 12"
                fill="none"
                className="absolute left-0 -bottom-1.5 w-full h-2.5 text-[#F2B329]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9.5C44 2.5 106 1.5 148 6.5"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </p>

          {/* 4. Helpful Quick Destination Cards */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 text-left">
            {HELPFUL_DESTINATIONS.map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl border border-[#E5EBF5] bg-[#FAFBFD] p-5 shadow-[0_8px_24px_-12px_rgba(4,31,73,0.08)] transition-all hover:border-[#F2B329] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#B88B32]">
                      {item.tag}
                    </span>
                    <IconComp
                      className="w-4 h-4 text-[#041F49]/70 group-hover:text-[#F2B329] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-[14.5px] font-bold text-[#041F49] mb-1 group-hover:text-[#0A3974]">
                    {item.title}
                  </h2>
                  <p className="text-[12.5px] text-[#475569] leading-relaxed font-light">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* 5. Contact & Social Info Pill Bar */}
          <ContactSocialPillBar />

          {/* 6. Primary Action Buttons */}
          <div className="mt-8 pb-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#041F49] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#082E63]"
            >
              <span>Back to Home</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/get-a-quote"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#041F49] transition-colors hover:border-[#041F49] hover:bg-[#F8FAFD]"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
