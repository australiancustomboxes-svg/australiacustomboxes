import React from "react";
import type { Metadata } from "next";
import { QuoteFormSection } from "@/components/home/QuoteFormSection";
import { BrandBuilderCtaSection } from "@/components/BrandBuilderCtaSection";

export const metadata: Metadata = {
  title: {
    absolute: "Get a Free Custom Packaging Quote | Reply in 2 Hours",
  },
  description:
    "Get a free quote for custom printed boxes, bags and accessories from 50 units. Made in Australia, free shipping, reply within 2 working hours.",
  alternates: {
    canonical: "https://www.australiancustomboxes.com.au/get-a-quote/",
  },
};

export default function GetAQuotePage() {
  return (
    <div className="w-full bg-white">
      <QuoteFormSection variant="page" />
      <BrandBuilderCtaSection compact />
    </div>
  );
}
