import {
  HeroSection,
  BenefitsSection,
  ProductTypesSection,
  BusinessAudienceSection,
  QuoteFormSection,
  BoxStylesSection,
  IndustriesSection,
  WhyACBSection,
  SustainabilitySection,
  BetterPackagingSection,
  PortfolioSection,
  QuoteCtaSection,
  LogoPrintingSection,
  CustomisationSection,
  HowItWorksSection,
  FaqSection,
  CustomerReviewsSection,
  BlogResourcesSection,
  BrandBuilderCtaSection,
} from "@/components/home";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildHomepageSchema, serializeJsonLd } from "@/lib/seo/schema";

const HOME_TITLE = "Australian Custom Boxes | Wholesale Custom Packaging Boxes";
const HOME_DESCRIPTION =
  "Australian Custom Boxes are Australian-made custom printed boxes, wholesale packaging boxes made to fit your product and printed with your logo.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: siteConfig.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [siteConfig.ogImage],
  },
};

const homepageSchema = buildHomepageSchema();

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homepageSchema) }}
      />

      {/* 1. Hero Section (Height: 1,032px | Background: #041F49) */}
      <HeroSection />

      {/* 2. Benefits Section (Height: 187.64px | Background: #FFFFFF) */}
      <BenefitsSection />

      {/* 3. Product Types Section: "Custom box types for every product" */}
      <ProductTypesSection />

      {/* 3.5 Business Audience Section: "Custom Printed Boxes for Small Businesses, Brands and Entrepreneurs" */}
      <BusinessAudienceSection />

      {/* 4. Free Quote Request Form Section: "Get your custom packaging quote." */}
      <QuoteFormSection />

      {/* 5. Box Styles Showcase: "Packaging designed around your brand." */}
      <BoxStylesSection />

      {/* 6. Industries Section: "Packaging for the way your industry sells." */}
      <IndustriesSection />

      {/* 7. Why ACB Section: "We don't just make boxes. We make brands look better." */}
      <WhyACBSection />

      {/* 8. Trusted manufacturer: "Trusted Custom Box Manufacturer in Australia" */}
      <SustainabilitySection />

      {/* 8.5 Materials: "Better packaging. Better future." */}
      <BetterPackagingSection />

      {/* 9. Portfolio Section: "Packaging made for brands like yours." */}
      <PortfolioSection />

      {/* 10. Quote CTA Section: "Ready to create packaging your customers will remember?" */}
      <QuoteCtaSection />

      {/* 10.5 Logo Printing Section: "Design Your Custom Boxes With Logo Printing" */}
      <LogoPrintingSection />

      {/* 11. Customisation Section: "Make Your Paperboard Boxes uniquely Yours." */}
      <CustomisationSection />

      {/* 12. How It Works Section: "From idea to doorstep in five simple steps." */}
      <HowItWorksSection homepageCopy />

      {/* 13. FAQ Section: "Questions, answered." */}
      <FaqSection homepageCopy />

      {/* 14. Customer Reviews Section: "What customers say" */}
      <CustomerReviewsSection />

      {/* 15. Packaging Resources / Blog Section: "Guides to help you package smarter." */}
      <BlogResourcesSection />

      {/* 16. Brand Builder CTA Section: "Let's build packaging that builds your brand." */}
      <BrandBuilderCtaSection compact homepageCopy />
    </>
  );
}
