import type { MetadataRoute } from "next";
import { CONTENT_VERSION_DATE, SITE } from "@/lib/site";
import { CITIES } from "@/lib/cities";
import { COUNTIES, PUBLISHED_PLACES } from "@/lib/places";
import { PSEO_SERVICES } from "@/lib/services-pseo";

// One sitemap at /sitemap.xml. Service × place URLs 308 to the service hub
// and are not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(CONTENT_VERSION_DATE);

  const staticRoutes = [
    "",
    "/services",
    "/dumpsters",
    "/book",
    "/service-areas",
    "/about",
    "/contact",
    "/blog",
    "/locations",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...PSEO_SERVICES.map((s) => ({
      url: `${SITE.url}/${s.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...CITIES.map((c) => ({
      url: `${SITE.url}/service-areas/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...COUNTIES.map((c) => ({
      url: `${SITE.url}/locations/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...PUBLISHED_PLACES.map((p) => ({
      url: `${SITE.url}/locations/${p.county}/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
