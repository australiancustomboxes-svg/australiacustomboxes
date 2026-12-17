import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import ContactPageView from "@/components/contact/ContactPageView";
import { BrandBuilderCtaSection } from "@/components/BrandBuilderCtaSection";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Australian Custom Boxes | Melbourne, VIC",
  },
  description:
    "Contact our Melbourne packaging team by phone, email or WhatsApp, Monday to Friday 9am to 5pm. Quotes answered within 2 working hours. Free shipping.",
  alternates: {
    canonical: "https://www.australiancustomboxes.com.au/contact-us/",
  },
};

const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: "https://www.australiancustomboxes.com.au/contact-us/",
  mainEntity: {
    "@type": "Organization",
    name: "Australian Custom Boxes",
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "VIC",
      addressCountry: "AU",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  },
};

export default function ContactUsPage() {
  return (
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CONTACT_PAGE_SCHEMA),
        }}
      />
      <ContactPageView />
      <BrandBuilderCtaSection compact />
    </div>
  );
}
