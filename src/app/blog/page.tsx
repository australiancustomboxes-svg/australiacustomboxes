import type { Metadata } from "next";
import { BlogResourcesSection } from "@/components/BlogResourcesSection";

export const metadata: Metadata = {
  title: { absolute: "Packaging Blog | Australian Custom Boxes" },
  description:
    "Packaging advice on box styles, materials, pricing and design from Australian Custom Boxes.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return <BlogResourcesSection isPageHeading />;
}
