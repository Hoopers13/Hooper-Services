import type { LucideIcon } from "lucide-react";
import {
  Truck,
  Hammer,
  Shovel,
  Mountain,
  Recycle,
  Building2,
  Layers,
  Construction,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  bullets: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "roll-off-dumpsters",
    title: "Roll-Off Dumpster Rental",
    short: "20- and 30-yard roll-off containers delivered fast.",
    description:
      "Clean, branded roll-off dumpsters for residential cleanouts, renovations, roofing, and commercial construction. Flat-rate pricing, same- or next-day drop-off.",
    icon: Truck,
    image: "/images/dumpsters-fleet-loaded-on-trailer.jpg",
    bullets: [
      "Same- or next-day delivery across the Nature Coast & Tampa Bay",
      "Flat-rate pricing — no per-pound surprises",
      "Driveway-safe drop, contractor-friendly turnaround",
    ],
  },
  {
    slug: "demolition",
    title: "Residential & Commercial Demolition",
    short: "Tear-downs, interior strip-outs and selective demo.",
    description:
      "Full house teardowns, garage and outbuilding demolition, interior gut and selective commercial demolition with on-site debris loadout.",
    icon: Hammer,
    image: "/images/extra-house-demolition-aftermath.jpeg",
    bullets: [
      "Single-family & manufactured home teardowns",
      "Interior strip-out for remodels & insurance work",
      "Commercial selective demolition with permit support",
    ],
  },
  {
    slug: "excavation-site-work",
    title: "Excavation & Site Work",
    short: "Footers, foundations, pads and lot clearing.",
    description:
      "Foundation digs, pad prep, lot clearing and grading with our excavator and skid-steer fleet. We pair every dig with on-site haul-off.",
    icon: Shovel,
    image: "/images/extra-excavator-foundation-dig-apartment.jpeg",
    bullets: [
      "Foundation & footer excavation",
      "Building pad cut, fill and compaction",
      "Lot clearing, grubbing and stump removal",
    ],
  },
  {
    slug: "hauling",
    title: "Debris & Material Hauling",
    short: "Mack tri-axle and roll-off haul-off, anywhere on site.",
    description:
      "Construction & demolition debris, concrete, asphalt and dirt hauling. Mack tri-axle dump trucks and roll-offs run the route so you keep building.",
    icon: Truck,
    image: "/images/home-mack-dump-trucks-pair.jpg",
    bullets: [
      "C&D, concrete, asphalt and dirt haul-off",
      "On-demand swaps for active sites",
      "Direct-to-yard tipping saves you tipping fees",
    ],
  },
  {
    slug: "fill-dirt-delivery",
    title: "Fill Dirt Delivery",
    short: "We deliver fill dirt and more.",
    description:
      "Clean fill dirt, #57 stone, and other earthwork materials delivered to your site by the truckload. Great for pad prep, low spots, pool fill-ins, grading, and drainage work.",
    icon: Mountain,
    image: "/images/home-dump-truck-unloading-fill-dirt.jpg",
    bullets: [
      "Clean, screened fill dirt — no debris",
      "#57 stone and other earthwork materials available",
      "Spread on-site with our skid-steers (add-on)",
      "Volume pricing for builders & site contractors",
    ],
  },
  {
    slug: "crushed-concrete",
    title: "Crushed Concrete & Base Materials",
    short: "Recycled concrete, paver base & limestone base.",
    description:
      "Recycled crushed concrete, paver base and limestone base \u2014 hard-pack aggregates that lock in tight for driveways, building pads, equipment yards and paver underlayment.",
    icon: Layers,
    image: "/images/home-texture-crushed-concrete.jpeg",
    bullets: [
      "Crushed concrete, paver base, limestone base",
      "Driveways, building pads, paver underlayment",
      "Truckload delivery across Central Florida",
    ],
  },
  {
    slug: "crushed-asphalt-millings",
    title: "Crushed Asphalt Millings",
    short: "Asphalt millings for low-maintenance drives.",
    description:
      "Asphalt millings compact tight, shed water and lock into a smooth, near-paved finish. The smart choice for long driveways and rural roads.",
    icon: Recycle,
    image: "/images/home-texture-crushed-asphalt-millings.jpg",
    bullets: [
      "Compacts to a paved-feel finish",
      "Long driveways, ranch roads, parking",
      "Truckload pricing & delivery",
    ],
  },
  {
    slug: "commercial-construction-support",
    title: "Commercial Construction Support",
    short: "Multi-yard accounts for active jobsites.",
    description:
      "Recurring swap accounts, multi-dumpster jobs and dispatcher-direct phones for GCs running active apartment, retail and tenant-improvement builds.",
    icon: Building2,
    image: "/images/home-blue-dumpster-apartment-construction.jpg",
    bullets: [
      "Multi-container active-site service",
      "GC accounts with monthly billing",
      "Dispatcher-direct line for swaps",
    ],
  },
];

export const PROCESS: { step: string; title: string; body: string; icon: LucideIcon }[] = [
  {
    step: "01",
    title: "Tell us what you’re tackling",
    body: "Call, text or fill the quote form. We size the right container and quote a flat rate in minutes.",
    icon: Construction,
  },
  {
    step: "02",
    title: "We drop it where you want it",
    body: "Driveway-safe placement, same- or next-day. We work around tight lots and active sites.",
    icon: Truck,
  },
  {
    step: "03",
    title: "Fill it. We haul it.",
    body: "Load at your pace. One call swaps a full box for an empty one — or we’re gone for good.",
    icon: Recycle,
  },
];
