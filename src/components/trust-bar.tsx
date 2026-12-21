"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Clock, Hammer, Recycle, MapPin } from "lucide-react";

// Every claim here is sourced from the live hoopers site:
//  - "our goal is to maintain Same Day Delivery"
//  - "Construction-Based, Demolition and Roll-Off Service"
//  - "We recycle more than 80% of all our destruction debris"
//  - "Cover a Large Area to All Corners of the State of Florida"
const items = [
  { icon: Clock, k: "Same day", label: "Delivery goal on roll-offs" },
  { icon: Hammer, k: "One crew", label: "Construction · demolition · roll-off" },
  { icon: Recycle, k: "80%+", label: "Of demolition debris recycled" },
  { icon: MapPin, k: "Statewide", label: "Demolition reach across Florida" },
];

export function TrustBar() {
  const reduce = useReducedMotion();
  return (
    <div className="border-b border-line bg-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid grid-cols-2 md:grid-cols-4">
        {items.map(({ icon: Icon, k, label }, i) => (
          <motion.div
            key={label}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start gap-3 py-6 md:py-8 pr-4 md:pl-6 md:first:pl-0 border-line md:border-l md:first:border-l-0"
          >
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand"><Icon className="h-[18px] w-[18px] text-white" aria-hidden /></span>
            <div>
              <p className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-ink">
                {k}
              </p>
              <p className="mt-0.5 text-[13px] md:text-sm text-foreground/65">{label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
