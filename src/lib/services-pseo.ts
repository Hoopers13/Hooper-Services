

export type PseoService = {
  slug: string;
  name: string;          // short H1 verb
  longName: string;      // full meta title segment
  category: "dumpster" | "demolition" | "site-work" | "materials" | "junk";
  intent: "transactional" | "commercial";
  /** 1-line promise used in meta description + hero subtitle. */
  promise: string;
  /** 3-4 bullet proof points used on the page body. */
  proof: string[];
  /** Pricing copy where applicable (real, sourced from DUMPSTERS). */
  pricing?: string;
  
  pillarHref: string;
};

export const PSEO_SERVICES: PseoService[] = [
  {
    slug: "dumpster-rental",
    name: "Dumpster Rental",
    longName: "Roll-Off Dumpster Rental",
    category: "dumpster",
    intent: "transactional",
    promise:
      "Flat-rate 20 and 30-yard roll-off containers with same-day delivery goal and clean, branded trucks.",
    proof: [
      "Two sizes in stock — 20 and 30 cubic yard, plus a heavy-duty concrete can",
      "Flat-rate pricing from $512, no hidden fuel or environmental fees",
      "14-day residential / 30-day commercial rental window",
      "Family-owned out of Brooksville — call the office, talk to a person",
    ],
    pricing: "From $512 (20 yd) · $617 (30 yd)",
    pillarHref: "/dumpsters",
  },
  {
    slug: "20-yard-dumpster",
    name: "20 Yard Dumpster",
    longName: "20 Yard Roll-Off Dumpster Rental",
    category: "dumpster",
    intent: "transactional",
    promise:
      "Our most popular size — 20-yard roll-off for kitchen/bath remodels, deck rebuilds, and mid-size cleanouts. $512 flat with 2 tons.",
    proof: [
      "20-yard capacity holds ~6 pickup-truck loads of debris",
      "2 tons included in the $512 flat rate",
      "Low-profile walls make loading by hand simple",
      "14-day residential / 30-day commercial rental window",
    ],
    pricing: "$512 flat — 2 tons included",
    pillarHref: "/dumpsters",
  },
  {
    slug: "30-yard-dumpster",
    name: "30 Yard Dumpster",
    longName: "30 Yard Roll-Off Dumpster Rental",
    category: "dumpster",
    intent: "transactional",
    promise:
      "The big one — 30-yard roll-off for full-house cleanouts, new construction, and demo waste. $617 flat with 3 tons.",
    proof: [
      "30-yard capacity — handles full-home cleanouts and small demo jobs",
      "3 tons included in the $617 flat rate",
      "Same trucks, same drivers — no third-party dispatchers",
      "Need a permit pull? We'll walk you through it",
    ],
    pricing: "$617 flat — 3 tons included",
    pillarHref: "/dumpsters",
  },
  {
    slug: "construction-dumpster",
    name: "Construction Dumpster",
    longName: "Construction Dumpster Rental",
    category: "dumpster",
    intent: "transactional",
    promise:
      "Dedicated containers for active job sites — multi-swap accounts, dispatcher-direct service, and on-time hauls.",
    proof: [
      "Builder pricing on standing accounts — one PO, all sites",
      "Direct line to dispatch, not a national call center",
      "Same-day swap-outs to keep crews productive",
      "30-day commercial rental terms standard",
    ],
    pillarHref: "/dumpsters",
  },
  {
    slug: "demolition",
    name: "Demolition",
    longName: "Demolition Contractor",
    category: "demolition",
    intent: "commercial",
    promise:
      "Full-service demolition crew — residential, commercial, pool, slab, and selective interior strip-outs. We bring the excavators, skid-steers, and roll-offs in-house.",
    proof: [
      "Licensed and insured demolition for FL projects of every size",
      "80% of demolition debris recycled — concrete, metal, clean wood",
      "Single-crew accountability: demo, haul-off, and site finish",
      "Statewide reach for commercial tear-downs",
    ],
    pillarHref: "/services",
  },
  {
    slug: "concrete-demolition",
    name: "Concrete Demolition",
    longName: "Concrete Demolition Contractor",
    category: "demolition",
    intent: "commercial",
    promise: "Concrete slab, pavement, and structure removal with haul-off and site preparation scoped together.",
    proof: [
      "Review access, utilities, and adjacent structures before removal",
      "Scope sawcutting, breaking, loading, and disposal as needed",
      "Coordinate roll-offs and trucks with the demolition crew",
      "Discuss base and grade requirements for the next phase",
    ],
    pillarHref: "/services",
  },
  {
    slug: "house-demolition",
    name: "House Demolition",
    longName: "House Demolition",
    category: "demolition",
    intent: "commercial",
    promise:
      "Single-family home tear-downs handled start to finish — permits, utility coordination, demo, haul-off, and rough grade.",
    proof: [
      "Permitting and utility disconnect coordination included",
      "Asbestos / lead surveys arranged when required",
      "All concrete and clean wood diverted from landfill where possible",
      "Site left graded and ready for the next phase",
    ],
    pillarHref: "/services",
  },
  {
    slug: "pool-demolition",
    name: "Pool Demolition",
    longName: "Pool Demolition & Removal",
    category: "demolition",
    intent: "commercial",
    promise:
      "Full or partial pool removal — we break out the shell, haul the debris, and backfill with clean fill or crushed concrete.",
    proof: [
      "Full demo or partial fill-in (engineered pool removal)",
      "Clean fill / crushed concrete delivered direct from our yard",
      "Compaction in lifts so the site stays buildable",
      "Final grade left clean — ready for sod or hardscape",
    ],
    pillarHref: "/services",
  },
  {
    slug: "commercial-demolition",
    name: "Commercial Demolition",
    longName: "Commercial Demolition Contractor",
    category: "demolition",
    intent: "commercial",
    promise:
      "Strip-outs, structural tear-downs, and site-prep demo for retail, office, and light-industrial across Florida.",
    proof: [
      "Selective interior demo for landlord turnovers and tenant build-outs",
      "Full structural demolition with on-site crushing where allowed",
      "Project-specific safety plans, insurance, and waste manifests",
      "Coordinated with GCs and owners' reps — no surprises",
    ],
    pillarHref: "/services",
  },
  {
    slug: "land-clearing",
    name: "Land Clearing",
    longName: "Land Clearing & Site Prep",
    category: "site-work",
    intent: "commercial",
    promise:
      "Lot clearing, brush removal, stump-outs, and rough grade so your build can start on schedule.",
    proof: [
      "Excavators, skid-steers, and mulchers in-house",
      "Wetland buffers and tree-save areas respected",
      "Clean haul-off of all vegetative debris",
      "Pad-ready rough grade left for the slab crew",
    ],
    pillarHref: "/services",
  },
  {
    slug: "junk-removal",
    name: "Junk Removal",
    longName: "Junk Removal & Cleanout Service",
    category: "junk",
    intent: "transactional",
    promise:
      "Full-service hauling for cluttered garages, estate cleanouts, and post-tenant turnovers — we load, you point.",
    proof: [
      "Same-day hauling on most cleanouts",
      "Furniture, appliances, e-waste, and yard debris all handled",
      "Recycled, donated, or properly disposed — never roadside dumped",
      "Estate, foreclosure, and hoarder cleanouts welcomed",
    ],
    pillarHref: "/services",
  },
  {
    slug: "fill-dirt",
    name: "Fill Dirt",
    longName: "Fill Dirt Delivery",
    category: "materials",
    intent: "transactional",
    promise:
      "Clean fill dirt delivered by the truckload for pool fill-ins, low-spot grading, and pad-build.",
    proof: [
      "Clean fill — no construction debris, no organics",
      "Single-load or multi-load delivery by tri-axle",
      "Mix with crushed concrete for engineered pool removal backfill",
      "Tickets on every load — quantities you can verify",
    ],
    pillarHref: "/services",
  },
  {
    slug: "crushed-concrete",
    name: "Crushed Concrete",
    longName: "Crushed Concrete & Base Materials",
    category: "materials",
    intent: "transactional",
    promise:
      "Recycled crushed concrete base material delivered for driveways, pad-bases, and structural fill.",
    proof: [
      "DOT-style base spec available on request",
      "Made from our own demolition stream — closed loop, lower cost",
      "Delivered by tri-axle direct from the Brooksville yard",
      "Pairs with fill dirt for engineered pool removals",
    ],
    pillarHref: "/services",
  },
];

export function getPseoService(slug: string): PseoService | undefined {
  return PSEO_SERVICES.find((s) => s.slug === slug);
}
