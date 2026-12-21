export type Dumpster = {
  slug: "20-yard" | "30-yard" | "20-yard-hd";
  size: 20 | 30;
  name: string;
  image: string;
  dims: { length: string; width: string; height: string };
  pickupTruckEquiv: string;
  /** Flat rental price in USD. null = call for pricing. */
  priceFrom: number | null;
  /** Included weight allowance in tons. null = no weight limit (concrete can). */
  tonsIncluded: number | null;
  /** Concrete (HD) can: no dump fee is charged. */
  noDumpFee?: boolean;
  /** Residential rental window in days. */
  residentialDays: number;
  /** Commercial rental window in days. */
  commercialDays: number;
  bestFor: string[];
  examples: string[];
};

/**
 * Pricing & terms reflect the rates published on hooper-services.com.
 * Overage: $15 / day past the rental window. Weight overage: $75 / ton.
 * Contractor / bulk / repeat pricing varies — call for a quote.
 */
export const PRICING_TERMS = {
  overagePerDay: 15,
  overagePerTon: 75,
  contractorNote: "Contractor pricing may vary for bulk or repeat rentals.",
  residentialDays: 14,
  commercialDays: 30,
  rentalNote: "14 days for residential rentals, 30-day terms for commercial.",
  concreteNote: "Concrete dumpsters have no dump fee and no weight limit.",
  gasSurchargePct: 5,
  gasNote: "A 5% gas surcharge applies to all dumpster rentals.",
} as const;

export const DUMPSTERS: Dumpster[] = [
  {
    slug: "20-yard",
    size: 20,
    name: "20-Yard C&D",
    image: "/images/dumpsters-20-yard-hoopers-branded.jpeg",
    dims: { length: "16 ft", width: "7.5 ft", height: "5 ft" },
    pickupTruckEquiv: "≈ 6–7 pickup loads",
    priceFrom: 512,
    tonsIncluded: 2,
    residentialDays: 14,
    commercialDays: 30,
    bestFor: [
      "Full-house cleanout",
      "Larger remodels (2+ rooms)",
      "Mid-size roof tear-offs",
      "Light demo & flooring",
    ],
    examples: ["Our most-requested size", "Sweet spot for mixed debris"],
  },
  {
    slug: "30-yard",
    size: 30,
    name: "30-Yard C&D",
    image: "/images/dumpsters-30-yard-hoopers-branded.jpeg",
    dims: { length: "22 ft", width: "7.5 ft", height: "6 ft" },
    pickupTruckEquiv: "≈ 9–10 pickup loads",
    priceFrom: 617,
    tonsIncluded: 3,
    residentialDays: 14,
    commercialDays: 30,
    bestFor: [
      "New construction & additions",
      "Whole-home demolition debris",
      "Commercial cleanouts & tenant improvement",
      "Estate cleanouts",
    ],
    examples: ["High walls for bulky items", "Built for active jobsites"],
  },
  {
    slug: "20-yard-hd",
    size: 20,
    name: "20-Yard Concrete (HD)",
    image: "/images/dumpsters-20-yard-hoopers-branded.jpeg",
    dims: { length: "16 ft", width: "7.5 ft", height: "5 ft" },
    pickupTruckEquiv: "≈ 6–7 pickup loads",
    priceFrom: 600,
    tonsIncluded: null,
    noDumpFee: true,
    residentialDays: 14,
    commercialDays: 30,
    bestFor: [
      "Concrete slabs & block",
      "Brick and masonry",
      "Heavy demolition debris",
      "Foundation & footing waste",
    ],
    examples: ["No dump fee, no weight limit", "Heavy-duty rated for dense concrete loads"],
  },
];
