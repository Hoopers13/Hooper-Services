/**
 * Cities served by Hoopers Construction Services.
 * Slugs match legacy WP URLs where reasonable so SEO equity can be redirected later.
 */

export type City = {
  slug: string;
  name: string;
  county: "Hernando" | "Pasco" | "Citrus" | "Hillsborough" | "Pinellas";
  intro: string;
  neighborhoods: string[];
  zip?: string[];
  hero?: string;
};

export const CITIES: City[] = [
  {
    slug: "brooksville",
    name: "Brooksville",
    county: "Hernando",
    intro:
      "Our home base. Roll-off dumpsters and demolition crews dispatched daily from our Cortez Boulevard yard.",
    neighborhoods: ["Downtown Brooksville", "Hill 'n Dale", "Pine Island", "Eastside"],
    zip: ["34601", "34602", "34604"],
  },
  {
    slug: "spring-hill",
    name: "Spring Hill",
    county: "Hernando",
    intro:
      "Same-day roll-off rentals across Spring Hill — from Mariner to Deltona, Pinehurst to Linden.",
    neighborhoods: ["Timber Pines", "Pinehurst", "Glen Lakes", "Wellington"],
    zip: ["34606", "34608", "34609", "34610"],
  },
  {
    slug: "spring-lake",
    name: "Spring Lake",
    county: "Hernando",
    intro:
      "Roll-off containers for the gated drives and ranch lots of Spring Lake and Croom communities.",
    neighborhoods: ["Spring Lake Highlands", "Croom-A-Coochee"],
  },
  {
    slug: "weeki-wachee",
    name: "Weeki Wachee",
    county: "Hernando",
    intro:
      "Container drops and clean-fill loads for the coast — from Glen Lakes to River Country Estates.",
    neighborhoods: ["River Country Estates", "Glen Lakes"],
  },
  {
    slug: "ridge-manor",
    name: "Ridge Manor",
    county: "Hernando",
    intro:
      "We run east toward Ridge Manor and the I-75 corridor daily — demo and dumpsters welcome.",
    neighborhoods: ["Ridge Manor Estates", "Ridge Manor West"],
  },
  {
    slug: "masaryktown",
    name: "Masaryktown",
    county: "Hernando",
    intro:
      "Roll-off rental and hauling for Masaryktown's farms, ranchettes and small commercial sites.",
    neighborhoods: ["Masaryktown", "South Brooksville"],
  },
  {
    slug: "hudson",
    name: "Hudson",
    county: "Pasco",
    intro:
      "Coast-friendly drop placement for Hudson cleanouts, remodels and roof tear-offs.",
    neighborhoods: ["Sea Pines", "Beacon Square", "Hudson Beach"],
  },
  {
    slug: "holiday",
    name: "Holiday",
    county: "Pasco",
    intro:
      "Tight driveways are our specialty — Holiday remodels and full-house cleanouts done right.",
    neighborhoods: ["Aloha Gardens", "Tahitian Gardens", "Holiday Gardens"],
  },
  {
    slug: "new-port-richey",
    name: "New Port Richey",
    county: "Pasco",
    intro:
      "Same- and next-day roll-off service across New Port Richey, Trinity and Jasmine Estates.",
    neighborhoods: ["Trinity", "Jasmine Estates", "Downtown NPR"],
  },
  {
    slug: "lutz",
    name: "Lutz",
    county: "Hillsborough",
    intro:
      "Lutz remodels, pool fill-ins and new-construction debris — we run the Suncoast Parkway daily.",
    neighborhoods: ["Cheval", "Lake Park", "Calusa Trace"],
  },
  {
    slug: "wesley-chapel",
    name: "Wesley Chapel",
    county: "Pasco",
    intro:
      "Wesley Chapel's growth corridor leans on us for builder accounts and home-remodel dumpsters.",
    neighborhoods: ["Seven Oaks", "Meadow Pointe", "Wiregrass Ranch", "Epperson"],
  },
  {
    slug: "dade-city",
    name: "Dade City",
    county: "Pasco",
    intro:
      "Historic Dade City demolitions, ranch cleanups and roll-off rentals delivered out of Brooksville.",
    neighborhoods: ["Downtown Dade City", "Lake Jovita"],
  },
  {
    slug: "zephyrhills",
    name: "Zephyrhills",
    county: "Pasco",
    intro:
      "Roll-off rentals, fill dirt and crushed concrete delivered to Zephyrhills builders & homeowners.",
    neighborhoods: ["Silverado", "Zephyr Lakes", "Downtown Zephyrhills"],
  },
  {
    slug: "tampa",
    name: "Tampa",
    county: "Hillsborough",
    intro:
      "Active commercial construction support across Tampa — multi-container accounts and dispatcher-direct service.",
    neighborhoods: ["South Tampa", "Westshore", "New Tampa", "Seminole Heights"],
  },
  {
    slug: "tampa-bay",
    name: "Tampa Bay",
    county: "Hillsborough",
    intro:
      "The greater Tampa Bay metro counts on Hoopers for high-cadence dumpster swaps and demolition.",
    neighborhoods: ["Tampa", "St. Pete", "Clearwater", "Brandon"],
  },
  {
    slug: "st-pete",
    name: "St. Petersburg",
    county: "Pinellas",
    intro:
      "St. Pete remodels, roofing tear-offs and cleanouts — clean trucks, neat drops, on time.",
    neighborhoods: ["Snell Isle", "Old Northeast", "Kenwood", "Skyway Marina"],
  },
  {
    slug: "clearwater",
    name: "Clearwater",
    county: "Pinellas",
    intro:
      "Coast-side cleanouts, hurricane recovery hauling and commercial demo across Clearwater.",
    neighborhoods: ["Sand Key", "Island Estates", "Countryside", "Downtown Clearwater"],
  },
  {
    slug: "inverness",
    name: "Inverness",
    county: "Citrus",
    intro:
      "Roll-off rentals, demolition and site work serving Inverness and the Withlacoochee corridor.",
    neighborhoods: ["Downtown Inverness", "Inverness Highlands"],
  },
  {
    slug: "lecanto",
    name: "Lecanto",
    county: "Citrus",
    intro:
      "Lecanto builders count on us for clean fill, crushed concrete and on-time dumpster swaps.",
    neighborhoods: ["Pine Ridge", "Black Diamond Ranch"],
  },
  {
    slug: "crystal-river",
    name: "Crystal River",
    county: "Citrus",
    intro:
      "Crystal River cleanouts, dock rebuilds and coastal demos — we work around tight, scenic sites.",
    neighborhoods: ["Kings Bay", "Ozello", "Crystal Glen"],
  },
  {
    slug: "homosassa",
    name: "Homosassa",
    county: "Citrus",
    intro:
      "Homosassa Springs, Old Homosassa and Sugarmill Woods — roll-offs and demolition delivered.",
    neighborhoods: ["Sugarmill Woods", "Old Homosassa", "Homosassa Springs"],
  },
  {
    slug: "beverly-hills",
    name: "Beverly Hills",
    county: "Citrus",
    intro:
      "Beverly Hills, Florida — remodel, repaint and re-roof projects get a clean, branded container.",
    neighborhoods: ["Beverly Hills", "Pine Ridge Estates"],
  },
  {
    slug: "floral-city",
    name: "Floral City",
    county: "Citrus",
    intro:
      "Floral City ranch teardowns and small-acreage cleanups handled by a local crew.",
    neighborhoods: ["Floral City", "Floral Park"],
  },
];

export function getCity(slug: string) {
  return CITIES.find((c) => c.slug === slug);
}
