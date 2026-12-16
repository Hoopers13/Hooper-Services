"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Clock, Hammer, Recycle, MapPin } from "lucide-react";

// Every claim here is sourced from the live hoopers site:
//  - "our goal is to maintain Same Day Delivery"
//  - "Construction-Based, Demolition and Roll-Off Service"
//  - "We recycle more than 80% of all our destruction debris"
//  - "Cover a Large Area to All Corners of the State of Florida"
const items = [
  { icon: Clock, label: "Same-day delivery goal", accent: "yellow" as const },
  { icon: Hammer, label: "Construction \u00b7 Demolition \u00b7 Roll-Off", accent: "blue" as const },
  { icon: Recycle, label: "80% of demolition debris recycled", accent: "yellow" as const },
  { icon: MapPin, label: "Statewide demolition reach", accent: "blue" as const },
];

export function TrustBar() {
  const reduce = useReducedMotion();
  return (
    <div className="border-y border-line bg-ink-elevated">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid grid-cols-2 md:grid-cols-4">
        {items.map(({ icon: Icon, label, accent }, i) => (
          <motion.div
            key={label}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="group flex items-center gap-3 py-5 md:py-7 border-r last:border-r-0 even:border-r-0 md:even:border-r border-line"
          >
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                accent === "yellow"
                  ? "bg-brand/10 border-line-yellow text-brand"
                  : "bg-blue/10 border-line-blue text-blue-300"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-sm md:text-[15px] text-foreground/85 font-medium">
              {label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
