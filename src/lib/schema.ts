import type {
  Thing,
  WithContext,
  LocalBusiness,
  HomeAndConstructionBusiness,
  Service,
  FAQPage,
  BreadcrumbList,
  OpeningHoursSpecification,
} from "schema-dts";
import { SITE } from "./site";
import { PSEO_SERVICES } from "./services-pseo";
import { getCounty, type Place } from "./places";


export function graph(items: WithContext<Thing>[]): WithContext<Thing> {
  const nodes = items.map((it) => {
    const { ["@context"]: _drop, ...rest } = it as Record<string, unknown>;
    return rest;
  });
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  } as unknown as WithContext<Thing>;
}

const ID = `${SITE.url}/#org`;

/** Hours block — Mon–Fri 7a–5p, Sat 8a–2p (legacy site). */
const OPENING_HOURS: OpeningHoursSpecification[] = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "07:00",
    closes: "17:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Saturday",
    opens: "08:00",
    closes: "14:00",
  },
];


function offerCatalog() {
  return {
    "@type": "OfferCatalog" as const,
    name: "Hoopers Construction Services — Service Catalog",
    itemListElement: PSEO_SERVICES.map((s) => ({
      "@type": "Offer" as const,
      itemOffered: {
        "@type": "Service" as const,
        name: s.longName,
        url: `${SITE.url}/${s.slug}`,
        description: s.promise,
      },
    })),
  };
}

export function organizationSchema(): WithContext<HomeAndConstructionBusiness> {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": ID,
    name: SITE.name,
    legalName: SITE.legalName,
    description: SITE.taglineShort,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    image: `${SITE.url}/brand/logo.png`,
    logo: `${SITE.url}/brand/logo.png`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    areaServed: [
      "Hernando County, FL",
      "Pasco County, FL",
      "Citrus County, FL",
      "Sumter County, FL",
      "Marion County, FL",
      "Hillsborough County, FL",
      "Pinellas County, FL",
      "Polk County, FL",
      "Lake County, FL",
    ].map((n) => ({ "@type": "AdministrativeArea", name: n })),
    openingHoursSpecification: OPENING_HOURS,
    hasOfferCatalog: offerCatalog(),
    knowsAbout: [
      "Roll-off dumpster rental",
      "Construction debris removal",
      "Residential and commercial demolition",
      "Pool demolition and removal",
      "Land clearing and site preparation",
      "Junk removal and estate cleanouts",
      "Fill dirt delivery",
      "Crushed concrete base material",
    ],
    sameAs: [SITE.social.facebook, SITE.social.google],
  };
}

/** Per-place variant: keeps the real HQ NAP (address + geo stay the actual
 *  business location — never faked per city) and instead narrows `areaServed`
 *  to the targeted city + county so each page carries a city-specific local
 *  signal. `pageUrl` ties the entity to the page it's rendered on. */
export function localBusinessForPlaceSchema(
  place: Place,
  pageUrl?: string,
): WithContext<LocalBusiness> {
  const county = getCounty(place.county);
  const base = organizationSchema() as unknown as Record<string, unknown>;
  const merged: Record<string, unknown> = {
    ...base,
    areaServed: [
      {
        "@type": "Place",
        name: `${place.name}, FL`,
        geo: {
          "@type": "GeoCoordinates",
          latitude: place.lat,
          longitude: place.lng,
        },
      },
      ...(county
        ? [{ "@type": "AdministrativeArea", name: `${county.name} County, FL` }]
        : []),
    ],
    hasMap: SITE.social.google,
  };
  if (pageUrl) {
    merged.mainEntityOfPage = {
      "@type": "WebPage",
      "@id": pageUrl,
      name: `${place.name}, FL — ${SITE.shortName}`,
    };
  }
  return merged as unknown as WithContext<LocalBusiness>;
}


export function serviceSchema(opts: {
  name: string;
  description: string;
  areaServed?: string;
  url: string;
}): WithContext<Service> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    provider: { "@id": ID },
    url: opts.url,
    areaServed: opts.areaServed ?? "Central Florida",
    serviceType: opts.name,
  };
}

export function faqSchema(items: { q: string; a: string }[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    // Speakable hints Google Assistant / AI Overviews on what to read out loud.
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".speakable", "[data-speakable]"],
    },
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: it.url,
    })),
  };
}
