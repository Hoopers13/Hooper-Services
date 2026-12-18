"use client";

import { ArrowUpRight, Phone, Truck, Sparkles } from "lucide-react";
import { SITE, SISTER_SITE } from "@/lib/site";

const items = [
  { Icon: Truck, label: "Same-day delivery goal" },
  { Icon: Sparkles, label: "Flat-rate roll-offs from $512" },
  // wide: only shown once there is room beside the cross-site referral link
  { Icon: Phone, label: "Family-owned · Brooksville, FL", wide: true },
];

/**
 * Slim top bar above the header. Rotates 3 marketing proof points on mobile
 * (marquee) and shows the phone CTA on the right at all sizes.
 */
export function AnnouncementBar() {
  return (
    <div className="relative z-[60] bg-ink-elevated text-white/85 border-b border-line text-[12px] md:text-[13px]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 md:px-8 h-9">
        <div className="flex-1 min-w-0 overflow-hidden">
          {/* mobile: marquee single line */}
          <div className="flex md:hidden whitespace-nowrap animate-marquee gap-10 w-max font-medium">
            {[...items, ...items].map(({ Icon, label }, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 text-brand" />
                {label}
              </span>
            ))}
          </div>
          {/* desktop: static row */}
          <div className="hidden md:flex items-center gap-7 font-medium">
            {items.map(({ Icon, label, wide }, i) => (
              <span
                key={i}
                className={wide ? "hidden xl:inline-flex items-center gap-2" : "inline-flex items-center gap-2"}
              >
                <Icon className="h-3.5 w-3.5 text-brand" />
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="shrink-0 flex items-center gap-4">
          {/* Cross-site referral to the sister concrete business. Mobile gets this
              in the header menu instead — no room beside the marquee. */}
          <a
            href={SISTER_SITE.url}
            target="_blank"
            rel="noopener"
            className="group hidden md:inline-flex items-center gap-1.5 whitespace-nowrap text-white/85 hover:text-brand transition-colors"
          >
            <span className="hidden lg:inline">Looking for {SISTER_SITE.prompt}?</span>
            <span className="lg:hidden">Concrete work?</span>
            <span className="font-semibold underline decoration-white/30 underline-offset-2 transition-colors group-hover:decoration-brand">
              Visit {SISTER_SITE.name}
            </span>
            <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <span aria-hidden="true" className="hidden md:inline h-3.5 w-px bg-white/25" />
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 font-semibold tracking-tight text-brand hover:text-brand-300 transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            {SITE.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
