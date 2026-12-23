import Link from "next/link";
import { ArrowRight, CalendarClock, Check, Fuel, Phone, Scale, ShieldCheck, Truck } from "lucide-react";
import { DUMPSTERS, PRICING_TERMS } from "@/lib/dumpsters";
import { SITE } from "@/lib/site";
import { Reveal } from "./reveal";

const twenty = DUMPSTERS.find((d) => d.slug === "20-yard")!;
const thirty = DUMPSTERS.find((d) => d.slug === "30-yard")!;

/**
 * "What's in the price / what costs extra" — replaces the long fee table on
 * the sizes page. Every number comes from lib/dumpsters.
 */
export function PricingBreakdown() {
  const included = [
    "Delivery and pickup",
    "Dump fees on the 20 and 30-yard",
    `${twenty.tonsIncluded} tons on the 20-yard, ${thirty.tonsIncluded} tons on the 30-yard`,
    `${PRICING_TERMS.residentialDays} days residential · ${PRICING_TERMS.commercialDays} days commercial`,
    "Concrete can: no dump fee and no weight limit",
  ];
  const extras = [
    { icon: CalendarClock, k: "Extra day", v: `$${PRICING_TERMS.overagePerDay}`, unit: "/day", note: "Only if you keep it past your rental window" },
    { icon: Scale, k: "Extra weight", v: `$${PRICING_TERMS.overagePerTon}`, unit: "/ton", note: "Tons over the included amount — 20 & 30-yard only" },
    { icon: Fuel, k: "Gas surcharge", v: `${PRICING_TERMS.gasSurchargePct}%`, unit: "", note: "Added to every dumpster rental, all sizes" },
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <Reveal className="lg:col-span-2">
        <div className="h-full rounded-3xl bg-ink p-7 text-white md:p-8">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <ShieldCheck className="h-5 w-5 text-brand-300" aria-hidden />
          </span>
          <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight">Included in every flat rate</h3>
          <ul className="mt-6 space-y-3.5">
            {included.map((t) => (
              <li key={t} className="flex items-start gap-3 text-[15px] text-white/85">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
        {extras.map(({ icon: Icon, k, v, unit, note }, i) => (
          <Reveal key={k} delay={i * 0.05}>
            <div className="flex h-full flex-col gap-4 rounded-3xl bg-white p-6 ring-1 ring-line shadow-[var(--shadow-card)] lg:flex-row lg:items-center">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50">
                <Icon className="h-5 w-5 text-blue" aria-hidden />
              </span>
              <div className="flex-1">
                <p className="font-semibold text-ink">{k}</p>
                <p className="mt-0.5 text-sm text-ink-muted">{note}</p>
              </div>
              <p className="font-display text-3xl font-black tracking-tight text-ink">
                {v}
                <span className="text-base font-semibold text-ink-muted">{unit}</span>
              </p>
            </div>
          </Reveal>
        ))}
        <p className="px-1 text-sm text-ink-muted sm:col-span-3 lg:col-span-1">
          No environmental fees. {PRICING_TERMS.contractorNote}
        </p>
      </div>
    </div>
  );
}

/** Project → size tiles (replaces the "Which size do I need?" table on the sizes page). */
export function SizeMatcher() {
  const tiles = [
    { project: "Kitchen or bath remodel", size: "20-yard", why: "About 6–7 pickup loads" },
    { project: "Garage or full-house cleanout", size: "20-yard", why: "Our most-requested size" },
    { project: "Mid-size roof tear-off", size: "20-yard", why: `${twenty.tonsIncluded} tons included` },
    { project: "New construction or addition", size: "30-yard", why: "Taller 6 ft walls for bulky loads" },
    { project: "Whole-home demo or estate cleanout", size: "30-yard", why: `About 9–10 pickup loads, ${thirty.tonsIncluded} tons included` },
    { project: "Concrete or block", size: "Concrete can", why: "No dump fee, no weight limit" },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tiles.map((t, i) => (
        <Reveal key={t.project} delay={i * 0.04}>
          <div className="flex h-full items-start justify-between gap-4 rounded-2xl bg-white p-5 ring-1 ring-line transition-shadow hover:shadow-[var(--shadow-card)]">
            <div>
              <p className="font-semibold text-ink">{t.project}</p>
              <p className="mt-1 text-sm text-ink-muted">{t.why}</p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-blue">
              {t.size}
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Closing booking band. */
export function BookingBand() {
  return (
    <section className="bg-paper py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-7 py-10 text-white md:px-12 md:py-12">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" aria-hidden />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-white/80">
                <Truck className="h-4 w-4" aria-hidden /> Family-owned · Brooksville yard
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">Ready to book a dumpster?</h2>
              <p className="mt-2 text-white/85">Book online in a couple of minutes, or call and a person answers.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[15px] font-semibold text-blue hover:bg-white/90"
              >
                Book online <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/40 px-6 text-[15px] font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden /> {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
