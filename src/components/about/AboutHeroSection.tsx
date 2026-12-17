import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Box, ShieldCheck, Truck } from "lucide-react";

const TRUST_HIGHLIGHTS = [
  {
    icon: Box,
    line1: "From 50 Units",
    line2: "Made in Australia",
  },
  {
    icon: ShieldCheck,
    line1: "6–8 Days",
    line2: "Fast Production",
  },
  {
    icon: Truck,
    line1: "Free Shipping",
    line2: "Australia-Wide",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.australiancustomboxes.com.au/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Us",
      item: "https://www.australiancustomboxes.com.au/about-us/",
    },
  ],
};

export default function AboutHeroSection() {
  return (
    <section
      aria-label="About Australian Custom Boxes"
      className="relative w-full bg-[#041F49] text-white min-h-[460px] overflow-hidden flex flex-col justify-center"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(BREADCRUMB_SCHEMA),
        }}
      />

      {/* Desktop Full-Bleed Right Showcase Image */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[62%] xl:w-[57%] 2xl:w-[55%]">
        <Image
          src="/images/about/acb-hero-boxes.jpg"
          alt="Australian Custom Boxes beige gift box with ACB logo and navy inner packaging"
          fill
          priority
          sizes="(min-width: 1024px) 57vw, 100vw"
          className="object-cover object-right"
        />
        {/* Narrow left-edge linear gradient strictly in navy margin before box lid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#041F49] to-transparent"
        />
      </div>

      {/* Left Column Content inside site-container (~45% width, vertically centered on desktop) */}
      <div className="site-container relative z-10 py-10 sm:py-12 lg:py-14">
        <div className="w-full lg:w-[45%]">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[12px] sm:text-[12.5px] text-white/75 mb-5 sm:mb-6 font-light"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="text-white/50">
              &gt;
            </span>
            <span className="text-white font-medium">About Us</span>
          </nav>

          {/* At a Glance Eyebrow */}
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[2.4px] text-[#F2B329] mb-2.5">
            <span>At a Glance · Melbourne Since 2019</span>
          </div>

          {/* H1 Heading (~64px on desktop, bold, tight leading) */}
          <h1 className="text-white text-[38px] sm:text-[48px] lg:text-[64px] font-bold tracking-tight leading-[1.04]">
            About Australian Custom Boxes
          </h1>

          {/* Description Copy */}
          <p className="mt-4 text-white/85 text-[14.5px] sm:text-[15.5px] font-light leading-[1.6] max-w-[460px]">
            Australian Custom Boxes is a Melbourne packaging business making
            custom printed boxes, bags and accessories since 2019. Everything is
            made in Australia from 50 units, with free shipping Australia-wide.
          </p>

          {/* 3 Feature Icons Row */}
          <div className="mt-7 flex flex-wrap items-center gap-6 sm:gap-7">
            {TRUST_HIGHLIGHTS.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.line1} className="flex items-center gap-2.5">
                  <IconComp
                    className="w-7 h-7 sm:w-8 sm:h-8 text-white/95 stroke-[1.5] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-[12px] sm:text-[12.5px] leading-[1.2] font-semibold text-white">
                    <span className="block">{item.line1}</span>
                    <span className="block">{item.line2}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Pill Button */}
          <div className="mt-7 sm:mt-8">
            <a
              href="#about-story"
              className="group inline-flex items-center gap-2.5 bg-[#F2B329] hover:bg-[#e3a51f] text-[#041F49] font-bold text-[12.5px] sm:text-[13px] px-6 py-3 rounded-full shadow-[0_10px_24px_-6px_rgba(242,179,41,0.45)] transition-all active:scale-95"
            >
              <span>Get to Know Us</span>
              <ArrowRight className="w-4 h-4 stroke-[2.2] transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Stacked Full-Width Image (aspect 3/2, object-cover, no rounded corners) */}
      <div className="lg:hidden relative w-full aspect-[3/2]">
        <Image
          src="/images/about/acb-hero-boxes.jpg"
          alt="Australian Custom Boxes beige gift box with ACB logo and navy inner packaging"
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover object-right"
        />
      </div>
    </section>
  );
}
