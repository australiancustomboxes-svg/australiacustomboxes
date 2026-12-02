import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllRoutes } from "@/config/routes";

export const dynamic = "force-static";

const DEFAULT_LAST_MODIFIED = new Date("2026-12-02T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = getAllRoutes();
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return routes.map((route) => {
    const normalizedPath =
      route.path === "/" ? "/" : `${route.path.replace(/\/$/, "")}/`;

    return {
      url: `${baseUrl}${normalizedPath}`,
      lastModified: route.lastModified || DEFAULT_LAST_MODIFIED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    };
  });
}
