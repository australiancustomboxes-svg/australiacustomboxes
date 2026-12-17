import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import AboutHeroSection from "@/components/about/AboutHeroSection";
import AboutStoryStatsSection from "@/components/about/AboutStoryStatsSection";
import AboutValuesProcessSection from "@/components/about/AboutValuesProcessSection";
import AboutTeamWhyCtaSection from "@/components/about/AboutTeamWhyCtaSection";
import { BrandBuilderCtaSection } from "@/components/BrandBuilderCtaSection";

export const metadata: Metadata = {
  title: {
    absolute: "About Australian Custom Boxes | Packaging Since 2019",
  },
  description:
    "Melbourne packaging team making custom printed boxes since 2019. Made in Australia from 50 units, with free shipping Australia-wide. Meet the team behind ACB.",
  alternates: {
    canonical: "https://www.australiancustomboxes.com.au/about-us/",
  },
};

const ABOUT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: "https://www.australiancustomboxes.com.au/about-us/",
  mainEntity: {
    "@type": "Organization",
    name: "Australian Custom Boxes",
    url: "https://www.australiancustomboxes.com.au/",
    foundingDate: "2019",
    areaServed: "AU",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "VIC",
      addressCountry: "AU",
    },
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
  },
};

export default function AboutUsPage() {
  return (
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ABOUT_PAGE_SCHEMA),
        }}
      />
      <AboutHeroSection />
      <AboutStoryStatsSection />
      <AboutValuesProcessSection />
      <AboutTeamWhyCtaSection />
      <BrandBuilderCtaSection compact />
    </div>
  );
}
