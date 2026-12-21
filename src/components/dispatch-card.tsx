import Link from "next/link";
import { CalendarDays, Clock, FileText, Phone } from "lucide-react";
import { DUMPSTERS, PRICING_TERMS } from "@/lib/dumpsters";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Sticky sidebar card for interior pages: the three prices, what's included,
 * and the three ways to act (call, book online, written quote).
 */
export function DispatchCard({
  className,
  heading = "Talk to dispatch",
  note,
}: {
  className?: string;
  heading?: string;
  note?: React.ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-lift)]", className)}>
      <div className="on-dark px-6 py-5">
        <p className="label-tick text-white/70">{heading}</p>
        <a href={SITE.phoneHref} className="mt-2 block font-display text-3xl font-black tracking-tight text-white hover:text-brand-300">
          {SITE.phone}
        </a>
        <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
          <Clock className="h-4 w-4" aria-hidden /> Family-owned · Brooksville yard
        </p>
      </div>
      <ul className="divide-y divide-line px-6">
        {DUMPSTERS.map((d) => (
          <li key={d.slug} className="flex items-center justify-between gap-3 py-3">
            <span>
              <span className="block text-[15px] font-semibold text-ink">{d.name}</span>
              <span className="block text-xs text-ink-muted">
                {d.tonsIncluded !== null
                  ? `${d.tonsIncluded} tons · ${d.residentialDays} days res. / ${d.commercialDays} comm.`
                  : "No dump fee · no weight limit"}
              </span>
            </span>
            <span className="font-display text-xl font-black text-ink">
              {d.priceFrom !== null ? `$${d.priceFrom}` : "Call"}
            </span>
          </li>
        ))}
      </ul>
      <div className="grid gap-2 border-t border-line bg-ink-soft p-5">
        <a
          href={SITE.phoneHref}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ink text-[15px] font-semibold text-white hover:bg-ink-2"
        >
          <Phone className="h-4 w-4" /> Call now
        </a>
        <Link
          href="/book"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand text-[15px] font-semibold text-white hover:bg-brand-600"
        >
          <CalendarDays className="h-4 w-4" /> Book online
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-white text-sm font-semibold text-ink hover:border-ink"
        >
          <FileText className="h-4 w-4" /> Get a written quote
        </Link>
        <p className="pt-1 text-center text-xs text-ink-muted">
          {note ?? <>Extra days ${PRICING_TERMS.overagePerDay} · extra tons ${PRICING_TERMS.overagePerTon} · {PRICING_TERMS.gasSurchargePct}% gas surcharge</>}
        </p>
      </div>
    </div>
  );
}
