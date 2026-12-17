import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Every page URL ends with "/" (matches sitemap + canonicals). /about-us → 308 → /about-us/
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
