export const SITE = {
  name: "Hoopers Construction Services",
  shortName: "Hoopers",
  legalName: "Hoopers Construction Services, LLC",
  tagline: "Construction, demolition & roll-off services across Central Florida",
  description:
    "Hoopers Construction Services is a Construction-Based, Demolition and Roll-Off service for residential and commercial sites — family-owned in Brooksville, Florida.",
  url: "https://hooper-services.com",
  phone: "(352) 238-3147",
  phoneHref: "tel:+13522383147",
  email: "dumpster@hooperandsonsconcrete.com",
  // Verbatim positioning line used on the legacy site footer
  taglineShort:
    "Hoopers Construction Services is a Construction-Based, Demolition and Roll-Off Service for Residential and Commercial sites.",
  address: {
    street: "16297 Cortez Blvd",
    city: "Brooksville",
    region: "FL",
    postalCode: "34601",
    country: "US",
  },
  geo: { lat: 28.5495, lng: -82.396 }, // Brooksville, FL approx
  social: {
    facebook: "https://www.facebook.com/HoopersConstructionServices",
    google: "https://www.google.com/maps/place/Hoopers+Construction+Services",
  },
} as const;

/** Bump when visible page copy changes. Sitemap lastModified uses this, not the build clock. */
export const CONTENT_VERSION_DATE = "2026-12-18";

/**
 * Sister company. Hooper & Sons Concrete is a SEPARATE business on its own
 * domain — this is a cross-site referral for visitors who landed on the
 * roll-off/demolition site looking for concrete work. Deliberately not in NAV.
 */
export const SISTER_SITE = {
  name: "Hooper & Sons Concrete",
  url: "https://www.hooperandsonsconcrete.com",
  // Drives the prompt copy: "Looking for {prompt}?"
  prompt: "concrete work",
} as const;

// Header nav only. Blog is intentionally omitted here and lives in the footer.
// v4: task-first labels, modeled on how the leading roll-off sites organize
// their menus (sizes & pricing first, then what goes in, services, areas).
export const NAV = [
  { href: "/dumpsters", label: "Sizes & Pricing" },
  { href: "/dumpsters#what-goes-in", label: "What Goes In" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
