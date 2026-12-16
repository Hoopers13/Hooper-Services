import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { DumpstersGrid } from "@/components/dumpsters-grid";
import { Reveal } from "@/components/reveal";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { DUMPSTERS, PRICING_TERMS } from "@/lib/dumpsters";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Roll-Off Dumpster Rental — 20 & 30 Yard | Sizes & Pricing",
  description:
    "Pick the right roll-off dumpster for your job. Compare 20 and 30-yard C&D and heavy-duty concrete rentals from Hoopers Construction Services — flat-rate pricing across Central Florida.",
  alternates: { canonical: `${SITE.url}/dumpsters` },
};

const FAQS = [
  {
    q: "What's included in the flat rate?",
    a: "Delivery, pickup, your rental window and a set tonnage allowance. Overages are billed per ton at posted rates — no surprises.",
  },
  {
    q: "How long can I keep the dumpster?",
    a: "Standard rental windows are 14 days (2 weeks). Need it longer? Just ask — extensions are billed at a low daily rate.",
  },
  {
    q: "What can't go in the dumpster?",
    a: "No tires, batteries, paint, oils, asbestos, refrigerants or hazardous materials. Mattresses & appliances may be subject to a small surcharge — call to confirm.",
  },
  {
    q: "Do I need a permit?",
    a: "Most driveway drops don't need one. Street placements often do — we'll walk you through your city's rule before we deliver.",
  },
];

export default function DumpstersPage() {
  return (
    <>
      <Section eyebrow="Roll-off dumpsters" tone="dark" className="pt-32 md:pt-40">
        <Reveal>
          <h1 className="h-display text-5xl md:text-7xl text-foreground max-w-4xl">
            Pick a size. We&apos;ll do the rest.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/75">
            Our 20 and 30-yard C&D roll-offs and heavy-duty concrete cans cover
            everything from a single garage cleanout to a full apartment build.
            Branded, clean, and placed by drivers who know how to land a box on
            a tight drive.
          </p>
          <div className="mt-8">
            <Button href="/book" withArrow>Book a dumpster online</Button>
          </div>
        </Reveal>
      </Section>

      <Section tone="soft" className="pt-0">
        <DumpstersGrid />
      </Section>

      <Section eyebrow="Flat-rate pricing" tone="dark">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <Reveal className="min-w-0 lg:col-span-5">
            <h2 className="h-display text-3xl md:text-5xl text-foreground">
              Honest pricing, posted on the page.
            </h2>
            <p className="mt-5 text-foreground/75 leading-relaxed max-w-md">
              Every Hoopers roll-off is a flat rate that includes delivery,
              pickup, your rental window and a set weight allowance. Overages
              are billed at <span className="text-foreground font-semibold">${PRICING_TERMS.overagePerDay}/day</span>
              {" "}past the rental and <span className="text-foreground font-semibold">${PRICING_TERMS.overagePerTon}/ton</span>
              {" "}over the included weight — nothing else.
            </p>
            <p className="mt-4 text-sm text-foreground/55 max-w-md">
              {PRICING_TERMS.contractorNote}
            </p>
          </Reveal>
          <Reveal className="min-w-0 lg:col-span-7" delay={0.1}>
            <div role="region" aria-label="Dumpster pricing" tabIndex={0} className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-sm">
                <thead className="bg-ink-soft text-foreground/70">
                  <tr>
                    <th className="text-left px-5 py-3 font-medium">Size</th>
                    <th className="text-right px-5 py-3 font-medium">Flat rate</th>
                    <th className="text-right px-5 py-3 font-medium">Tonnage</th>
                    <th className="text-right px-5 py-3 font-medium">Rental</th>
                  </tr>
                </thead>
                <tbody>
                  {DUMPSTERS.map((d) => (
                    <tr key={d.slug} className="border-t border-line">
                      <td className="px-5 py-4 font-semibold text-foreground">{d.name}</td>
                      <td className="px-5 py-4 text-right text-brand font-semibold">
                        {d.priceFrom !== null ? `$${d.priceFrom}` : "Call"}
                      </td>
                      <td className="px-5 py-4 text-right text-foreground/80">{d.tonsIncluded} ton</td>
                      <td className="px-5 py-4 text-right text-foreground/80">
                        {d.residentialDays} days
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="FAQ" tone="dark">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="h-display text-3xl md:text-5xl text-foreground">
              The fine print, plain English.
            </h2>
          </div>
          <div className="md:col-span-8">
            <Faq items={FAQS} />
          </div>
        </div>
      </Section>

      <JsonLd data={faqSchema(FAQS)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Dumpsters", url: `${SITE.url}/dumpsters` },
        ])}
      />
    </>
  );
}
