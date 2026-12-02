import React from "react";
import type { Metadata } from "next";
import NotFoundView from "@/components/not-found/NotFoundView";
import { BrandBuilderCtaSection } from "@/components/BrandBuilderCtaSection";

export const metadata: Metadata = {
  title: {
    absolute: "404 Page Not Found | Australian Custom Boxes",
  },
  description:
    "The page you requested could not be found. Browse custom printed boxes made in Australia or request a free packaging quote.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="w-full bg-white">
      <NotFoundView />
      <BrandBuilderCtaSection compact />
    </div>
  );
}
