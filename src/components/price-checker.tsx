"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Phone, Check } from "lucide-react";
import { DUMPSTERS, PRICING_TERMS } from "@/lib/dumpsters";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const LABEL: Record<string, string> = {
  "20-yard": "20-yard",
  "30-yard": "30-yard",
  "20-yard-hd": "Concrete",
};

/**
 * Hero price checker. One tap per size shows the real flat price and what it
 * includes — the step the national sites hide behind a ZIP form.
 */
export function PriceChecker({ className }: { className?: string }) {
  const [slug, setSlug] = useState<string>("20-yard");
  const d = DUMPSTERS.find((x) => x.slug === slug) ?? DUMPSTERS[0];

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-lift)]", className)}>
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <p className="text-sm font-semibold text-ink">Check your price</p>
        <p className="text-xs text-ink-muted">Flat rate + 5% gas surcharge</p>
      </div>
      <div role="tablist" aria-label="Dumpster size" className="grid grid-cols-3 gap-1.5 p-2 bg-ink-soft">
        {DUMPSTERS.map((x) => (
          <button
            key={x.slug}
            role="tab"
            aria-selected={x.slug === slug}
            onClick={() => setSlug(x.slug)}
            className={cn(
              "rounded-lg px-2 py-2.5 text-sm font-semibold transition-colors",
              x.slug === slug ? "bg-ink text-white" : "bg-white text-ink hover:bg-white/70 border border-line"
            )}
          >
            {LABEL[x.slug]}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-xl font-extrabold text-ink">{d.name}</p>
            <p className="text-sm text-ink-muted">
              {d.dims.length} × {d.dims.width} × {d.dims.height} · {d.pickupTruckEquiv.replace("≈ ", "~")}
            </p>
          </div>
          <p className="font-display text-5xl font-black leading-none text-ink">
            {d.priceFrom !== null ? `$${d.priceFrom}` : "Call"}
          </p>
        </div>
        <ul className="mt-4 grid gap-1.5 text-[15px] text-ink/85 sm:grid-cols-2">
          {(d.tonsIncluded !== null
            ? [
                "Delivery & pickup",
                "Dump fees",
                `${d.tonsIncluded} tons included`,
                `${d.residentialDays} days residential · ${d.commercialDays} commercial`,
              ]
            : [
                "No dump fee",
                "No weight limit",
                "Delivery & pickup",
                `${d.residentialDays} days residential · ${d.commercialDays} commercial`,
              ]
          ).map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-blue" aria-hidden /> {t}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-muted">
          Best for: {d.bestFor.slice(0, 3).join(" · ")}. Extra days ${PRICING_TERMS.overagePerDay}
          {d.tonsIncluded !== null ? `, extra tons $${PRICING_TERMS.overagePerTon}` : ""}. Plus {PRICING_TERMS.gasSurchargePct}% gas surcharge.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {d.priceFrom !== null ? (
            <Link
              href="/book"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand text-[15px] font-semibold text-white hover:bg-brand-600"
            >
              <CalendarDays className="h-4 w-4" /> Book it
            </Link>
          ) : (
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand text-[15px] font-semibold text-white hover:bg-brand-600"
            >
              Get a quote
            </Link>
          )}
          <a
            href={SITE.phoneHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ink text-[15px] font-semibold text-white hover:bg-ink-2"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
        </div>
      </div>
    </div>
  );
}
