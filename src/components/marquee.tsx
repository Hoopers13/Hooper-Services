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
              className="inline-flex items-center gap-3 text-2xl md:text-3xl font-semibold tracking-tight text-foreground/70 hover:text-brand transition-colors"
            >
              {c.name}
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
          ))}
        </div>
      </div>
      <div className="py-5 border-t border-line group">
        <div className="flex w-max gap-12 animate-marquee-reverse pauseable whitespace-nowrap will-change-transform">
          {items.map((c, i) => (
            <span
              key={`b-${c.slug}-${i}`}
              className="inline-flex items-center gap-3 text-2xl md:text-3xl font-semibold tracking-tight text-foreground/50 hover:text-blue transition-colors"
            >
              {c.name}
              <span className="h-1.5 w-1.5 rounded-full bg-blue" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
