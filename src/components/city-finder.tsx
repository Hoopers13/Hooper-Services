"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, MapPin, ArrowRight, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export type FinderCity = { slug: string; name: string; county: string; zip?: string[] };

/**
 * Type-to-filter list of cities with their own service-area page. Matches on
 * city name, county or ZIP. Grouped by county so people can scan.
 */
export function CityFinder({ cities }: { cities: FinderCity[] }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const groups = useMemo(() => {
    const hits = cities.filter(
      (c) =>
        !query ||
        c.name.toLowerCase().includes(query) ||
        c.county.toLowerCase().includes(query) ||
        c.zip?.some((z) => z.startsWith(query))
    );
    const by = new Map<string, FinderCity[]>();
    for (const c of hits) by.set(c.county, [...(by.get(c.county) ?? []), c]);
    return [...by.entries()];
  }, [cities, query]);

  return (
    <div className="rounded-2xl border border-line bg-white p-5 md:p-6 shadow-[var(--shadow-card)]">
      <label htmlFor="city-finder" className="text-sm font-semibold text-ink">
        Find your city or ZIP
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" aria-hidden />
        <input
          id="city-finder"
          type="search"
          inputMode="search"
          autoComplete="off"
          placeholder="e.g. Spring Hill or 34606"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="h-12 w-full rounded-lg border border-line-strong bg-white pl-11 pr-4 text-base text-ink placeholder:text-ink-muted focus:border-blue focus:outline-none"
        />
      </div>

      {groups.length === 0 ? (
        <div className="mt-5 rounded-xl bg-ink-soft p-5">
          <p className="font-semibold text-ink">No page for “{q}” yet — we may still cover it.</p>
          <p className="mt-1 text-sm text-ink-muted">
            We run trucks across Central Florida from Brooksville. Call and we&apos;ll tell you in one minute.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={SITE.phoneHref} className="inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-white">
              <Phone className="h-4 w-4" /> {SITE.phone}
            </a>
            <Link href="/locations" className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink hover:border-ink">
              Browse all 100+ communities <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(([county, list]) => (
            <div key={county}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{county} County</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {list.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/service-areas/${c.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:border-ink hover:bg-ink-soft"
                    >
                      <MapPin className="h-3.5 w-3.5 text-blue" aria-hidden />
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
