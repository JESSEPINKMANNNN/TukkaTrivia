import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { listEvents } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/events",
    "/partner",
    "/private-events",
    "/community",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/events" || route === "" ? ("daily" as const) : ("weekly" as const),
    priority: route === "" ? 1 : route === "/events" || route === "/partner" ? 0.9 : 0.7,
  }));

  const eventRoutes = listEvents({ includePast: false }).map((event) => ({
    url: `${SITE_CONFIG.siteUrl}/events/${event.slug}`,
    lastModified: new Date(event.updatedAt),
    changeFrequency: "daily" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...eventRoutes];
}
