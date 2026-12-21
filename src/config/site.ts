import { brandColors } from "./colors";

export const siteConfig = {
  name: "Australian Custom Boxes",
  shortName: "AusCustomBoxes",
  description:
    "Premium custom printed packaging boxes in Australia. High quality custom mailer boxes, product boxes, retail packaging, and eco-friendly shipping boxes.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.australiancustomboxes.com.au",
  ogImage: "/images/logo/Australian-Custom-Boxes-Logo-Profile.png",
  branding: {
    logo: "/images/logo/Australian-Custom-Box-Logo.png",
    logoProfile: "/images/logo/Australian-Custom-Boxes-Logo-Profile.png",
    favicon: "/favicon.png",
    kangarooIcon: "/images/logo/Australian-Flag-Kangaroo-Icon.png",
    colors: brandColors,
  },
  contact: {
    email: "sales@australiancustomboxes.com.au",
    phone: "+61 470 300 318",
    address: "20 Directions Drive, Greenvale VIC 3059, Australia",
    addressParts: {
      streetAddress: "20 Directions Drive",
      addressLocality: "Greenvale",
      addressRegion: "VIC",
      postalCode: "3059",
      addressCountry: "AU",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=20+Directions+Drive+Greenvale+VIC+3059",
  },
  links: {
    facebook: "https://www.facebook.com/people/Australian-Custom-Boxes/61597649287917/",
    instagram: "https://www.instagram.com/australiancustomboxes/",
    linkedin: "https://www.linkedin.com/company/australian-custom-boxes",
    pinterest: "https://au.pinterest.com/australiancustomboxes/",
    youtube: "https://www.youtube.com/channel/UCG9j-R2jyf5wEc5OTO4CTeA",
    twitter: "https://x.com/auscustomboxes",
  },
  security: {
    // Honeypot field name (bots will fill this, humans won't see it)
    honeypotField: "hp_company_website",
    // Minimum time in milliseconds that a human takes to fill a form
    minSubmissionDurationMs: 2500,
    // Max age of a form session (e.g. 2 hours)
    maxSubmissionDurationMs: 2 * 60 * 60 * 1000,
  },
};

export type SiteConfig = typeof siteConfig;
