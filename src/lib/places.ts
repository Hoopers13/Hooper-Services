/**
 * Places (cities, towns, CDPs, unincorporated communities) Hoopers serves.
 * Authoritative source of truth for the programmatic /{service}/{place}
 * pages and the /locations link-hub. Distance is computed from Brooksville HQ.
 *
 * Coordinates are Census-published centroids (approximate, public domain).
 * Mark `published: false` to hide a place from sitemap + indexing while we
 * fill out unique copy.
 */

export type CountySlug =
  | "hernando"
  | "pasco"
  | "citrus"
  | "sumter"
  | "hillsborough"
  | "pinellas"
  | "marion"
  | "polk"
  | "lake";

export type PlaceType = "city" | "town" | "cdp" | "community";

export type Place = {
  slug: string;
  name: string;
  county: CountySlug;
  type: PlaceType;
  lat: number;
  lng: number;
  /** Optional ZIP codes — used in body copy where present. */
  zip?: string[];
  /** 1-2 sentence local context — surfaced verbatim if set. */
  blurb?: string;
  /** When false, page is built but noindexed and excluded from sitemap. */
  published?: boolean;
  /** Optional curated landing page slug (existing CITIES entry). */
  legacySlug?: string;
};

export type County = {
  slug: CountySlug;
  name: string;
  state: "FL";
  seat: string;
  blurb: string;
};

/** Brooksville HQ coordinates (approx). */
export const HQ = { lat: 28.5556, lng: -82.3879, city: "Brooksville" };

export const COUNTIES: County[] = [
  {
    slug: "hernando",
    name: "Hernando County",
    state: "FL",
    seat: "Brooksville",
    blurb:
      "Our home county. Same-day roll-off delivery, demolition, and material hauling across every community from the Gulf coast to the I-75 corridor.",
  },
  {
    slug: "pasco",
    name: "Pasco County",
    state: "FL",
    seat: "Dade City",
    blurb:
      "Daily routes through Pasco for builder accounts, residential remodels, and large-lot cleanups — from Hudson on the coast to Dade City inland.",
  },
  {
    slug: "citrus",
    name: "Citrus County",
    state: "FL",
    seat: "Inverness",
    blurb:
      "Roll-off rentals, demolition, and base materials across Citrus — Crystal River, Inverness, Lecanto, and every community in between.",
  },
  {
    slug: "sumter",
    name: "Sumter County",
    state: "FL",
    seat: "Bushnell",
    blurb:
      "Sumter County builders and homeowners — including The Villages corridor — count on us for fill dirt, crushed concrete, and dumpster swaps.",
  },
  {
    slug: "hillsborough",
    name: "Hillsborough County",
    state: "FL",
    seat: "Tampa",
    blurb:
      "Active commercial construction support across Tampa Bay — multi-container accounts, on-site dispatch, and selective interior demo.",
  },
  {
    slug: "pinellas",
    name: "Pinellas County",
    state: "FL",
    seat: "Clearwater",
    blurb:
      "Coast-side cleanouts, hurricane recovery hauling, and tight-driveway roll-off placement across the Pinellas peninsula.",
  },
  {
    slug: "marion",
    name: "Marion County",
    state: "FL",
    seat: "Ocala",
    blurb:
      "Marion County demolition, land clearing, and material delivery — Ocala-area new construction and rural ranch projects.",
  },
  {
    slug: "polk",
    name: "Polk County",
    state: "FL",
    seat: "Bartow",
    blurb:
      "Polk County roll-off rentals and demolition along the I-4 growth corridor — Lakeland, Winter Haven, and Davenport.",
  },
  {
    slug: "lake",
    name: "Lake County",
    state: "FL",
    seat: "Tavares",
    blurb:
      "Lake County dumpster service, demolition, and base materials — Mount Dora, Clermont, Leesburg and the surrounding communities.",
  },
];

export const PLACES: Place[] = [
  // ── Hernando ────────────────────────────────────────────────────────────
  { slug: "brooksville",      name: "Brooksville",         county: "hernando", type: "city",     lat: 28.5556, lng: -82.3879, zip: ["34601","34602","34604","34605"], legacySlug: "brooksville",   published: true,
    blurb: "Our home base. Roll-off dumpsters and demolition crews dispatched daily from our yard on Cortez Boulevard." },
  { slug: "spring-hill",      name: "Spring Hill",         county: "hernando", type: "cdp",      lat: 28.4769, lng: -82.5232, zip: ["34606","34607","34608","34609","34610"], legacySlug: "spring-hill", published: true,
    blurb: "Florida's largest CDP — same-day roll-off rentals from Mariner to Deltona, Pinehurst to Linden." },
  { slug: "spring-lake",      name: "Spring Lake",         county: "hernando", type: "cdp",      lat: 28.4794, lng: -82.2331, legacySlug: "spring-lake", published: true },
  { slug: "weeki-wachee",     name: "Weeki Wachee",        county: "hernando", type: "city",     lat: 28.5172, lng: -82.5723, legacySlug: "weeki-wachee", published: true },
  { slug: "weeki-wachee-gardens", name: "Weeki Wachee Gardens", county: "hernando", type: "cdp", lat: 28.5306, lng: -82.6448, published: true },
  { slug: "hernando-beach",   name: "Hernando Beach",      county: "hernando", type: "cdp",      lat: 28.4717, lng: -82.6620, published: true },
  { slug: "masaryktown",      name: "Masaryktown",         county: "hernando", type: "cdp",      lat: 28.4439, lng: -82.4598, legacySlug: "masaryktown", published: true },
  { slug: "ridge-manor",      name: "Ridge Manor",         county: "hernando", type: "cdp",      lat: 28.5283, lng: -82.1842, legacySlug: "ridge-manor", published: true },
  { slug: "brookridge",       name: "Brookridge",          county: "hernando", type: "cdp",      lat: 28.5300, lng: -82.4854, published: true },
  { slug: "garden-grove",     name: "Garden Grove",        county: "hernando", type: "cdp",      lat: 28.4847, lng: -82.4348, published: true },
  { slug: "hill-n-dale",      name: "Hill 'n Dale",        county: "hernando", type: "cdp",      lat: 28.5394, lng: -82.2982, published: true },
  { slug: "high-point",       name: "High Point",          county: "hernando", type: "cdp",      lat: 28.4889, lng: -82.4945, published: true },
  { slug: "pine-island",      name: "Pine Island",         county: "hernando", type: "community",lat: 28.5500, lng: -82.6500, published: true },
  { slug: "timber-pines",     name: "Timber Pines",        county: "hernando", type: "community",lat: 28.4972, lng: -82.5621, published: true },
  { slug: "istachatta",       name: "Istachatta",          county: "hernando", type: "community",lat: 28.6800, lng: -82.2700, published: true },
  { slug: "nobleton",         name: "Nobleton",            county: "hernando", type: "community",lat: 28.6500, lng: -82.2700, published: true },

  // ── Pasco ───────────────────────────────────────────────────────────────
  { slug: "dade-city",        name: "Dade City",           county: "pasco", type: "city",     lat: 28.3650, lng: -82.1959, legacySlug: "dade-city",    published: true },
  { slug: "zephyrhills",      name: "Zephyrhills",         county: "pasco", type: "city",     lat: 28.2336, lng: -82.1812, legacySlug: "zephyrhills",  published: true },
  { slug: "new-port-richey",  name: "New Port Richey",     county: "pasco", type: "city",     lat: 28.2442, lng: -82.7193, legacySlug: "new-port-richey", published: true },
  { slug: "port-richey",      name: "Port Richey",         county: "pasco", type: "city",     lat: 28.2716, lng: -82.7193, published: true },
  { slug: "san-antonio",      name: "San Antonio",         county: "pasco", type: "city",     lat: 28.3360, lng: -82.2737, published: true },
  { slug: "st-leo",           name: "Saint Leo",           county: "pasco", type: "town",     lat: 28.3361, lng: -82.2598, published: true },
  { slug: "hudson",           name: "Hudson",              county: "pasco", type: "cdp",      lat: 28.3644, lng: -82.6932, legacySlug: "hudson",       published: true },
  { slug: "land-o-lakes",     name: "Land O' Lakes",       county: "pasco", type: "cdp",      lat: 28.2114, lng: -82.4581, published: true },
  { slug: "wesley-chapel",    name: "Wesley Chapel",       county: "pasco", type: "cdp",      lat: 28.2391, lng: -82.3279, legacySlug: "wesley-chapel", published: true },
  { slug: "trinity",          name: "Trinity",             county: "pasco", type: "cdp",      lat: 28.1822, lng: -82.6815, published: true },
  { slug: "holiday",          name: "Holiday",             county: "pasco", type: "cdp",      lat: 28.1880, lng: -82.7392, legacySlug: "holiday",      published: true },
  { slug: "aripeka",          name: "Aripeka",             county: "pasco", type: "cdp",      lat: 28.4313, lng: -82.6618, published: true },
  { slug: "bayonet-point",    name: "Bayonet Point",       county: "pasco", type: "cdp",      lat: 28.3322, lng: -82.6843, published: true },
  { slug: "beacon-square",    name: "Beacon Square",       county: "pasco", type: "cdp",      lat: 28.2002, lng: -82.7593, published: true },
  { slug: "connerton",        name: "Connerton",           county: "pasco", type: "cdp",      lat: 28.2614, lng: -82.4151, published: true },
  { slug: "crystal-springs",  name: "Crystal Springs",     county: "pasco", type: "community",lat: 28.1761, lng: -82.1726, published: true },
  { slug: "elfers",           name: "Elfers",              county: "pasco", type: "cdp",      lat: 28.2169, lng: -82.7281, published: true },
  { slug: "jasmine-estates",  name: "Jasmine Estates",     county: "pasco", type: "cdp",      lat: 28.2939, lng: -82.7032, published: true },
  { slug: "key-vista",        name: "Key Vista",           county: "pasco", type: "cdp",      lat: 28.1813, lng: -82.7570, published: true },
  { slug: "lacoochee",        name: "Lacoochee",           county: "pasco", type: "cdp",      lat: 28.4655, lng: -82.1690, published: true },
  { slug: "meadow-oaks",      name: "Meadow Oaks",         county: "pasco", type: "cdp",      lat: 28.3536, lng: -82.6126, published: true },
  { slug: "moon-lake",        name: "Moon Lake",           county: "pasco", type: "cdp",      lat: 28.3611, lng: -82.5773, published: true },
  { slug: "pasadena-hills",   name: "Pasadena Hills",      county: "pasco", type: "cdp",      lat: 28.3286, lng: -82.2620, published: true },
  { slug: "shady-hills",      name: "Shady Hills",         county: "pasco", type: "cdp",      lat: 28.4061, lng: -82.5395, published: true },
  { slug: "trilby",           name: "Trilby",              county: "pasco", type: "community",lat: 28.4533, lng: -82.2003, published: true },

  // ── Citrus ──────────────────────────────────────────────────────────────
  { slug: "inverness",        name: "Inverness",           county: "citrus", type: "city",     lat: 28.8358, lng: -82.3304, legacySlug: "inverness",    published: true },
  { slug: "crystal-river",    name: "Crystal River",       county: "citrus", type: "city",     lat: 28.9025, lng: -82.5926, legacySlug: "crystal-river",published: true },
  { slug: "homosassa",        name: "Homosassa",           county: "citrus", type: "cdp",      lat: 28.7794, lng: -82.6157, legacySlug: "homosassa",    published: true },
  { slug: "homosassa-springs",name: "Homosassa Springs",   county: "citrus", type: "cdp",      lat: 28.8083, lng: -82.5754, published: true },
  { slug: "beverly-hills",    name: "Beverly Hills",       county: "citrus", type: "cdp",      lat: 28.9175, lng: -82.4554, legacySlug: "beverly-hills",published: true },
  { slug: "citrus-springs",   name: "Citrus Springs",      county: "citrus", type: "cdp",      lat: 28.9772, lng: -82.4570, published: true },
  { slug: "citrus-hills",     name: "Citrus Hills",        county: "citrus", type: "cdp",      lat: 28.8881, lng: -82.4126, published: true },
  { slug: "floral-city",      name: "Floral City",         county: "citrus", type: "cdp",      lat: 28.7497, lng: -82.2998, legacySlug: "floral-city", published: true },
  { slug: "hernando",         name: "Hernando",            county: "citrus", type: "cdp",      lat: 28.9128, lng: -82.3779, published: true },
  { slug: "lecanto",          name: "Lecanto",             county: "citrus", type: "cdp",      lat: 28.8525, lng: -82.4843, legacySlug: "lecanto",     published: true },
  { slug: "pine-ridge",       name: "Pine Ridge",          county: "citrus", type: "cdp",      lat: 28.9344, lng: -82.4540, published: true },
  { slug: "sugarmill-woods",  name: "Sugarmill Woods",     county: "citrus", type: "cdp",      lat: 28.7331, lng: -82.5057, published: true },
  { slug: "black-diamond",    name: "Black Diamond Ranch", county: "citrus", type: "community",lat: 28.8519, lng: -82.4900, published: true },
  { slug: "inverness-highlands-south", name: "Inverness Highlands South", county: "citrus", type: "cdp", lat: 28.7872, lng: -82.3548, published: true },
  { slug: "inverness-highlands-north", name: "Inverness Highlands North", county: "citrus", type: "cdp", lat: 28.8669, lng: -82.3654, published: true },

  // ── Sumter ──────────────────────────────────────────────────────────────
  { slug: "bushnell",         name: "Bushnell",            county: "sumter", type: "city",     lat: 28.6644, lng: -82.1115, published: true },
  { slug: "wildwood",         name: "Wildwood",            county: "sumter", type: "city",     lat: 28.8650, lng: -82.0404, published: true },
  { slug: "webster",          name: "Webster",             county: "sumter", type: "city",     lat: 28.6111, lng: -82.0529, published: true },
  { slug: "center-hill",      name: "Center Hill",         county: "sumter", type: "city",     lat: 28.6486, lng: -81.9954, published: true },
  { slug: "coleman",          name: "Coleman",             county: "sumter", type: "city",     lat: 28.8033, lng: -82.0735, published: true },
  { slug: "the-villages",     name: "The Villages",        county: "sumter", type: "cdp",      lat: 28.9342, lng: -81.9598, published: true,
    blurb: "Florida's largest active-adult community spans Sumter, Lake, and Marion counties — we deliver same-day to all three." },

  // ── Hillsborough ────────────────────────────────────────────────────────
  { slug: "tampa",            name: "Tampa",               county: "hillsborough", type: "city", lat: 27.9506, lng: -82.4572, legacySlug: "tampa",      published: true },
  { slug: "brandon",          name: "Brandon",             county: "hillsborough", type: "cdp",  lat: 27.9378, lng: -82.2859, published: true },
  { slug: "riverview",        name: "Riverview",           county: "hillsborough", type: "cdp",  lat: 27.8661, lng: -82.3265, published: true },
  { slug: "plant-city",       name: "Plant City",          county: "hillsborough", type: "city", lat: 28.0186, lng: -82.1145, published: true },
  { slug: "temple-terrace",   name: "Temple Terrace",      county: "hillsborough", type: "city", lat: 28.0353, lng: -82.3892, published: true },
  { slug: "apollo-beach",     name: "Apollo Beach",        county: "hillsborough", type: "cdp",  lat: 27.7714, lng: -82.4032, published: true },
  { slug: "carrollwood",      name: "Carrollwood",         county: "hillsborough", type: "cdp",  lat: 28.0508, lng: -82.4942, published: true },
  { slug: "citrus-park",      name: "Citrus Park",         county: "hillsborough", type: "cdp",  lat: 28.0741, lng: -82.5689, published: true },
  { slug: "town-n-country",   name: "Town 'n' Country",    county: "hillsborough", type: "cdp",  lat: 28.0103, lng: -82.5762, published: true },
  { slug: "westchase",        name: "Westchase",           county: "hillsborough", type: "cdp",  lat: 28.0567, lng: -82.6151, published: true },
  { slug: "egypt-lake-leto",  name: "Egypt Lake-Leto",     county: "hillsborough", type: "cdp",  lat: 28.0125, lng: -82.4900, published: true },
  { slug: "university",       name: "University",          county: "hillsborough", type: "cdp",  lat: 28.0716, lng: -82.4296, published: true },
  { slug: "mango",            name: "Mango",               county: "hillsborough", type: "cdp",  lat: 27.9817, lng: -82.3068, published: true },
  { slug: "seffner",          name: "Seffner",             county: "hillsborough", type: "cdp",  lat: 27.9842, lng: -82.2754, published: true },
  { slug: "dover",            name: "Dover",               county: "hillsborough", type: "cdp",  lat: 28.0086, lng: -82.2231, published: true },
  { slug: "thonotosassa",     name: "Thonotosassa",        county: "hillsborough", type: "cdp",  lat: 28.0608, lng: -82.2934, published: true },
  { slug: "lutz",             name: "Lutz",                county: "hillsborough", type: "cdp",  lat: 28.1508, lng: -82.4615, legacySlug: "lutz",        published: true },
  { slug: "odessa",           name: "Odessa",              county: "hillsborough", type: "cdp",  lat: 28.1908, lng: -82.5912, published: true },

  // ── Pinellas ────────────────────────────────────────────────────────────
  { slug: "clearwater",       name: "Clearwater",          county: "pinellas", type: "city",  lat: 27.9659, lng: -82.8001, legacySlug: "clearwater",  published: true },
  { slug: "st-petersburg",    name: "St. Petersburg",      county: "pinellas", type: "city",  lat: 27.7676, lng: -82.6404, legacySlug: "st-pete",     published: true },
  { slug: "largo",            name: "Largo",               county: "pinellas", type: "city",  lat: 27.9095, lng: -82.7873, published: true },
  { slug: "dunedin",          name: "Dunedin",             county: "pinellas", type: "city",  lat: 28.0197, lng: -82.7787, published: true },
  { slug: "tarpon-springs",   name: "Tarpon Springs",      county: "pinellas", type: "city",  lat: 28.1463, lng: -82.7568, published: true },
  { slug: "palm-harbor",      name: "Palm Harbor",         county: "pinellas", type: "cdp",   lat: 28.0780, lng: -82.7637, published: true },
  { slug: "oldsmar",          name: "Oldsmar",             county: "pinellas", type: "city",  lat: 28.0339, lng: -82.6651, published: true },
  { slug: "safety-harbor",    name: "Safety Harbor",       county: "pinellas", type: "city",  lat: 28.0036, lng: -82.6929, published: true },
  { slug: "east-lake",        name: "East Lake",           county: "pinellas", type: "cdp",   lat: 28.1086, lng: -82.6915, published: true },

  // ── Marion ──────────────────────────────────────────────────────────────
  { slug: "ocala",            name: "Ocala",               county: "marion", type: "city",  lat: 29.1872, lng: -82.1401, published: true },
  { slug: "belleview",        name: "Belleview",           county: "marion", type: "city",  lat: 29.0552, lng: -82.0537, published: true },
  { slug: "dunnellon",        name: "Dunnellon",           county: "marion", type: "city",  lat: 29.0530, lng: -82.4584, published: true },
  { slug: "silver-springs-shores", name: "Silver Springs Shores", county: "marion", type: "cdp", lat: 29.1086, lng: -82.0212, published: true },
  { slug: "marion-oaks",      name: "Marion Oaks",         county: "marion", type: "cdp",   lat: 29.0119, lng: -82.2068, published: true },
  { slug: "citra",            name: "Citra",               county: "marion", type: "community", lat: 29.4108, lng: -82.1117, published: true },
  { slug: "anthony",          name: "Anthony",             county: "marion", type: "community", lat: 29.3050, lng: -82.1162, published: true },

  // ── Polk ────────────────────────────────────────────────────────────────
  { slug: "lakeland",         name: "Lakeland",            county: "polk", type: "city",  lat: 28.0395, lng: -81.9498, published: true },
  { slug: "winter-haven",     name: "Winter Haven",        county: "polk", type: "city",  lat: 28.0222, lng: -81.7329, published: true },
  { slug: "auburndale",       name: "Auburndale",          county: "polk", type: "city",  lat: 28.0653, lng: -81.7929, published: true },
  { slug: "bartow",           name: "Bartow",              county: "polk", type: "city",  lat: 27.8964, lng: -81.8431, published: true },
  { slug: "davenport",        name: "Davenport",           county: "polk", type: "city",  lat: 28.1611, lng: -81.6020, published: true },
  { slug: "haines-city",      name: "Haines City",         county: "polk", type: "city",  lat: 28.1147, lng: -81.6203, published: true },
  { slug: "lake-wales",       name: "Lake Wales",          county: "polk", type: "city",  lat: 27.9011, lng: -81.5859, published: true },

  // ── Lake ────────────────────────────────────────────────────────────────
  { slug: "tavares",          name: "Tavares",             county: "lake", type: "city",  lat: 28.8047, lng: -81.7287, published: true },
  { slug: "eustis",           name: "Eustis",              county: "lake", type: "city",  lat: 28.8525, lng: -81.6854, published: true },
  { slug: "mount-dora",       name: "Mount Dora",          county: "lake", type: "city",  lat: 28.8028, lng: -81.6448, published: true },
  { slug: "leesburg",         name: "Leesburg",            county: "lake", type: "city",  lat: 28.8108, lng: -81.8779, published: true },
  { slug: "clermont",         name: "Clermont",            county: "lake", type: "city",  lat: 28.5494, lng: -81.7728, published: true },
  { slug: "groveland",        name: "Groveland",           county: "lake", type: "city",  lat: 28.5577, lng: -81.8519, published: true },
  { slug: "minneola",         name: "Minneola",            county: "lake", type: "city",  lat: 28.5733, lng: -81.7459, published: true },
  { slug: "mascotte",         name: "Mascotte",            county: "lake", type: "city",  lat: 28.5777, lng: -81.8867, published: true },
  { slug: "howey-in-the-hills", name: "Howey-in-the-Hills", county: "lake", type: "town", lat: 28.7177, lng: -81.7748, published: true },
];

// ── Helpers ────────────────────────────────────────────────────────────────

export const PUBLISHED_PLACES = PLACES.filter((p) => p.published !== false);

export function getPlace(slug: string): Place | undefined {
  return PLACES.find((p) => p.slug === slug);
}

export function getCounty(slug: string): County | undefined {
  return COUNTIES.find((c) => c.slug === slug);
}

export function placesByCounty(county: CountySlug): Place[] {
  return PUBLISHED_PLACES.filter((p) => p.county === county).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

/** Haversine distance in miles between two coords. */
export function milesBetween(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function distanceFromHQ(p: Place): number {
  return milesBetween(HQ, p);
}

const COMPASS = [
  "north",
  "northeast",
  "east",
  "southeast",
  "south",
  "southwest",
  "west",
  "northwest",
] as const;

/** Compass bearing of a place from Brooksville HQ, from real coordinates. */
export function directionFromHQ(p: Place): (typeof COMPASS)[number] {
  const φ1 = (HQ.lat * Math.PI) / 180;
  const φ2 = (p.lat * Math.PI) / 180;
  const Δλ = ((p.lng - HQ.lng) * Math.PI) / 180;
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  const deg = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  return COMPASS[Math.round(deg / 45) % 8];
}

export function placeTypeLabel(p: Place): string {
  if (p.type === "cdp") return "census-designated place";
  if (p.type === "community") return "unincorporated community";
  return p.type;
}

/** N nearest other places, sorted by Haversine. */
export function nearbyPlaces(place: Place, count = 6): Place[] {
  return PUBLISHED_PLACES.filter((p) => p.slug !== place.slug)
    .map((p) => ({ p, d: milesBetween(place, p) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, count)
    .map((x) => x.p);
}
