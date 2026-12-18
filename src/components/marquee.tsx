"use client";

import { CITIES } from "@/lib/cities";

export function ServiceAreaMarquee() {
  const items = [...CITIES, ...CITIES]; // duplicate for seamless loop
  // Reverse direction marquee underneath for kinetic balance
  return (
    <div
      className="relative overflow-hidden border-y border-line bg-ink-soft"
      aria-label="Service areas"
    >
      {/* gradient mask edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-ink-soft to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-ink-soft to-transparent" />

      <div className="py-5 group">
        <div className="flex w-max gap-12 animate-marquee pauseable whitespace-nowrap will-change-transform">
          {items.map((c, i) => (
            <span
              key={`a-${c.slug}-${i}`}
              className="inline-flex items-center gap-3 font-display text-3xl md:text-5xl font-black uppercase tracking-tight text-white hover:text-brand transition-colors"
            >
              {c.name}
              <span className="h-2.5 w-2.5 rotate-45 bg-brand" />
            </span>
          ))}
        </div>
      </div>
      <div className="py-5 border-t border-line group">
        <div className="flex w-max gap-12 animate-marquee-reverse pauseable whitespace-nowrap will-change-transform">
          {items.map((c, i) => (
            <span
              key={`b-${c.slug}-${i}`}
              className="inline-flex items-center gap-3 font-display text-3xl md:text-5xl font-black uppercase tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)] hover:[-webkit-text-stroke:1px_var(--brand-yellow)] transition-colors"
            >
              {c.name}
              <span className="h-2.5 w-2.5 rotate-45 border border-white/40" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
