import React from "react";
import type { Metadata } from "next";
import ThankYouView from "@/components/thank-you/ThankYouView";
import { BrandBuilderCtaSection } from "@/components/BrandBuilderCtaSection";

export const metadata: Metadata = {
  title: {
    absolute: "Thank You for Your Quote Request | Australian Custom Boxes",
  },
  description:
    "Your custom packaging quote request has been received. Our packaging experts will review your specifications and respond within 2 working hours.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://www.australiancustomboxes.com.au/thank-you/",
  },
};

export default function ThankYouPage() {
  return (
    <div className="w-full bg-white">
      <ThankYouView />
      <BrandBuilderCtaSection compact />
    </div>
  );
}
