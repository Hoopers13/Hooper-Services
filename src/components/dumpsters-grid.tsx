import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Ruler, Truck, Weight } from "lucide-react";
import { DUMPSTERS, PRICING_TERMS } from "@/lib/dumpsters";
import { SITE } from "@/lib/site";
import { asset } from "@/lib/media";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

/**
 * Size & price cards. Modeled on how the national roll-off sites present sizes
 * (dimensions, pickup-truck loads, best uses) — but with Hoopers' real flat
 * price printed on every card instead of hidden behind a form.
 */
export function DumpstersGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {DUMPSTERS.map((d, i) => {
        const popular = d.slug === "20-yard";
        const specs = [
          { icon: Ruler, v: `${d.dims.length.replace(" ft", "")} × ${d.dims.width.replace(" ft", "")} × ${d.dims.height}` },
          { icon: Truck, v: d.pickupTruckEquiv.replace("≈ ", "About ") },
          d.tonsIncluded !== null
            ? { icon: Weight, v: `${d.tonsIncluded} tons included` }
            : { icon: Weight, v: "No weight limit · no dump fee" },
        ];
        return (
          <Reveal key={d.slug} delay={i * 0.06} className="h-full">
            <article
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white transition-shadow duration-300",
                popular
                  ? "ring-2 ring-brand shadow-[var(--shadow-lift)]"
                  : "ring-1 ring-line shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)]"
              )}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink-soft">
                <Image
                  src={asset(d.image)}
                  alt={`${d.name} roll-off dumpster`}
                  fill
                  sizes="(min-width:1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {popular && (
                  <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white shadow">
                    Most requested
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue">
                  {d.slug === "20-yard-hd" ? "Concrete & block" : "Construction & household"}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-ink">{d.name}</h3>

                <div className="mt-4 flex items-baseline gap-2">
                  {d.priceFrom !== null ? (
                    <>
                      <span className="font-display text-5xl font-black leading-none tracking-tight text-ink">${d.priceFrom}</span>
                      <span className="text-sm text-ink-muted">flat rate</span>
                    </>
                  ) : (
                    <span className="font-display text-4xl font-black leading-none text-ink">Call for price</span>
                  )}
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {specs.map(({ icon: Icon, v }) => (
                    <li key={v} className="flex items-center gap-3 text-[15px] text-ink">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50">
                        <Icon className="h-4 w-4 text-blue" aria-hidden />
                      </span>
                      {v}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {d.bestFor.map((b) => (
                    <span key={b} className="rounded-full bg-ink-soft px-3 py-1 text-[13px] text-ink/80">
                      {b}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-7">
                  {d.priceFrom !== null ? (
                    <Link
                      href="/book"
                      className={cn(
                        "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[15px] font-semibold transition-colors",
                        popular ? "bg-brand text-white hover:bg-brand-600" : "bg-ink text-white hover:bg-ink-2"
                      )}
                    >
                      {d.slug === "20-yard-hd" ? "Book the concrete can" : `Book the ${d.size}-yard`}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  ) : (
                    <a
                      href={SITE.phoneHref}
                      className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-ink text-[15px] font-semibold text-white hover:bg-ink-2"
                    >
                      Call for a concrete quote
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Plain-English fee table — every number comes from lib/dumpsters. */
export function FeesTable({ className }: { className?: string }) {
  const twenty = DUMPSTERS.find((d) => d.slug === "20-yard")!;
  const thirty = DUMPSTERS.find((d) => d.slug === "30-yard")!;
  const hd = DUMPSTERS.find((d) => d.slug === "20-yard-hd")!;
  const rows: { item: string; cost: string; note: string }[] = [
    { item: "20-yard flat rate", cost: `$${twenty.priceFrom}`, note: `Delivery, pickup, dump fees and ${twenty.tonsIncluded} tons` },
    { item: "30-yard flat rate", cost: `$${thirty.priceFrom}`, note: `Delivery, pickup, dump fees and ${thirty.tonsIncluded} tons` },
    { item: "Residential rental", cost: `${PRICING_TERMS.residentialDays} days`, note: "Included on every size" },
    { item: "Commercial rental", cost: `${PRICING_TERMS.commercialDays} days`, note: "Included — 30-day terms for commercial accounts" },
    { item: "Extra day", cost: `$${PRICING_TERMS.overagePerDay}/day`, note: "Only if you keep it past the window" },
    { item: "Extra weight", cost: `$${PRICING_TERMS.overagePerTon}/ton`, note: "20 & 30-yard only — tons over the included allowance" },
    { item: "Concrete (HD) flat rate", cost: hd.priceFrom !== null ? `$${hd.priceFrom}` : "Call", note: "Delivery & pickup — no dump fee and no weight limit" },
    { item: "Gas surcharge", cost: `${PRICING_TERMS.gasSurchargePct}%`, note: "Added to every dumpster rental, all sizes" },
  ];
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]", className)}>
      <table className="w-full text-left text-[15px]">
        <caption className="sr-only">Dumpster rental prices and fees</caption>
        <thead className="bg-ink-soft text-xs uppercase tracking-[0.12em] text-ink-muted">
          <tr>
            <th scope="col" className="px-5 py-3 font-semibold">What</th>
            <th scope="col" className="px-5 py-3 font-semibold">Cost</th>
            <th scope="col" className="hidden px-5 py-3 font-semibold sm:table-cell">What it covers</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.item}>
              <th scope="row" className="px-5 py-3.5 font-medium text-ink">
                {r.item}
                <span className="mt-0.5 block text-sm font-normal text-ink-muted sm:hidden">{r.note}</span>
              </th>
              <td className="px-5 py-3.5 font-display text-lg font-extrabold text-ink whitespace-nowrap">{r.cost}</td>
              <td className="hidden px-5 py-3.5 text-ink-muted sm:table-cell">{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-line bg-ink-soft px-5 py-3 text-sm text-ink-muted">
        {PRICING_TERMS.gasNote} No environmental fees. {PRICING_TERMS.contractorNote}
      </p>
    </div>
  );
}
