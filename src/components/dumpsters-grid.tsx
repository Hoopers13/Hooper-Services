import Image from "next/image";
import Link from "next/link";
import { Check, Ruler, Truck, Weight, CalendarDays } from "lucide-react";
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
    <div className="grid gap-5 lg:grid-cols-3">
      {DUMPSTERS.map((d, i) => {
        const popular = d.slug === "20-yard";
        const specs = [
          { icon: Ruler, k: "Size", v: `${d.dims.length} × ${d.dims.width} × ${d.dims.height}` },
          { icon: Truck, k: "Holds", v: d.pickupTruckEquiv.replace("≈ ", "about ") },
          d.tonsIncluded !== null
            ? { icon: Weight, k: "Weight included", v: `${d.tonsIncluded} tons` }
            : { icon: Weight, k: "Weight & dump fee", v: "No limit · no dump fee" },
          { icon: CalendarDays, k: "Rental", v: `${d.residentialDays} days res. · ${d.commercialDays} comm.` },
        ];
        return (
          <Reveal key={d.slug} delay={i * 0.06} className="h-full">
            <article
              className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-[var(--shadow-card)]",
                popular ? "border-ink ring-1 ring-ink" : "border-line"
              )}
            >
              {popular && (
                <div className="bg-ink px-5 py-2 text-center text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
                  Most requested
                </div>
              )}
              <div className="relative aspect-[16/9] bg-ink-soft">
                <Image
                  src={asset(d.image)}
                  alt={`${d.name} roll-off dumpster`}
                  fill
                  sizes="(min-width:1024px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">{d.name}</h3>
                    <p className="mt-1 text-sm text-ink-muted">{d.examples[0]}</p>
                  </div>
                  <div className="text-right shrink-0">
                    {d.priceFrom !== null ? (
                      <>
                        <p className="font-display text-4xl font-black leading-none text-ink">${d.priceFrom}</p>
                        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">flat rate</p>
                      </>
                    ) : (
                      <>
                        <p className="font-display text-3xl font-black leading-none text-ink">Call</p>
                        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">quoted by load</p>
                      </>
                    )}
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
                  {specs.map(({ icon: Icon, k, v }) => (
                    <div key={k} className="bg-white p-3">
                      <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                        <Icon className="h-3.5 w-3.5" aria-hidden /> {k}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Best for</p>
                <ul className="mt-2 space-y-1.5">
                  {d.bestFor.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[15px] text-ink/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 grid gap-2">
                  {d.priceFrom !== null ? (
                    <Link
                      href="/book"
                      className="inline-flex h-12 items-center justify-center rounded-lg bg-brand text-[15px] font-semibold text-white hover:bg-brand-600"
                    >
                      {d.slug === "20-yard-hd" ? "Book the concrete can" : `Book the ${d.size}-yard`}
                    </Link>
                  ) : (
                    <a
                      href={SITE.phoneHref}
                      className="inline-flex h-12 items-center justify-center rounded-lg bg-ink text-[15px] font-semibold text-white hover:bg-ink-2"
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
