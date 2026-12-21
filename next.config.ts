import type { NextConfig } from "next";

// Legacy WordPress URL slugs from hooper-services.com that we 301 to the
// canonical /service-areas/[city] structure for SEO continuity.
const LEGACY_CITY_REDIRECTS: { from: string; to: string }[] = [
  { from: "/beverly-hills-dumpster-rental", to: "/service-areas/beverly-hills" },
  { from: "/brooksville-dumpster-rental", to: "/service-areas/brooksville" },
  { from: "/clearwater-dumpster-rental", to: "/service-areas/clearwater" },
  { from: "/crystal-river-dumpster-rental", to: "/service-areas/crystal-river" },
  { from: "/dade-city-dumpster-rental", to: "/service-areas/dade-city" },
  { from: "/floral-city-dumpster-rental", to: "/service-areas/floral-city" },
  { from: "/holiday-dumpster-rental", to: "/service-areas/holiday" },
  { from: "/homosassa-dumpster-rental", to: "/service-areas/homosassa" },
  { from: "/hudson-dumpster-rental", to: "/service-areas/hudson" },
  { from: "/inverness-dumpster-rental", to: "/service-areas/inverness" },
  { from: "/lecanto-dumpster-rental", to: "/service-areas/lecanto" },
  { from: "/lutz-dumpster-rental", to: "/service-areas/lutz" },
  // legacy used the misspelling "mazaryktown"; canonical is "masaryktown"
  { from: "/mazaryktown-dumpster-rental", to: "/service-areas/masaryktown" },
  { from: "/masaryktown-dumpster-rental", to: "/service-areas/masaryktown" },
  { from: "/new-port-richey-dumpster-rental", to: "/service-areas/new-port-richey" },
  { from: "/ridge-manor-dumpster-rental", to: "/service-areas/ridge-manor" },
  { from: "/spring-hill-dumpster-rental", to: "/service-areas/spring-hill" },
  { from: "/spring-lake-dumpster-rental", to: "/service-areas/spring-lake" },
  { from: "/st-pete-dumpster-rental", to: "/service-areas/st-pete" },
  { from: "/tampa-bay-dumpster-rental", to: "/service-areas/tampa-bay" },
  { from: "/tampa", to: "/service-areas/tampa" },
  { from: "/weeki-wachee-dumpster-rental", to: "/service-areas/weeki-wachee" },
  { from: "/wesley-chapel-dumpster-rental", to: "/service-areas/wesley-chapel" },
  // legacy used the misspelling "zephryhills"; canonical is "zephyrhills"
  { from: "/zephryhills-dumpster-rental", to: "/service-areas/zephyrhills" },
  { from: "/zephyrhills-dumpster-rental", to: "/service-areas/zephyrhills" },
  { from: "/dumpster-rental-city-name", to: "/service-areas" },
];

const nextConfig: NextConfig = {
  // Media is served from this project's own Vercel Blob store (see
  // scripts/upload-blob.mjs). Allow next/image to optimize those URLs.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  async redirects() {
    return [
      ...LEGACY_CITY_REDIRECTS.map((r) => ({
        source: r.from,
        destination: r.to,
        permanent: true,
      })),
      // Retired 15-yard URLs go directly to the current dumpster hub.
      {
        source: "/15-yard-dumpster/:place",
        destination: "/dumpsters",
        permanent: true,
      },
      {
        source: "/15-yard-dumpster",
        destination: "/dumpsters",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
