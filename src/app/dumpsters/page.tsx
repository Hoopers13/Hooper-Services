import type { Metadata } from "next";
import { Section, SectionHead } from "@/components/ui/section";
import { DumpstersGrid, FeesTable } from "@/components/dumpsters-grid";
import { ItemsGuide, SizeHelper } from "@/components/items-guide";
import { PageHero } from "@/components/page-hero";
import { DispatchCard } from "@/components/dispatch-card";
import { Reveal } from "@/components/reveal";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { DUMPSTERS, PRICING_TERMS } from "@/lib/dumpsters";
import { Button } from "@/components/ui/button";

const twenty = DUMPSTERS.find((d) => d.slug === "20-yard")!;
const thirty = DUMPSTERS.find((d) => d.slug === "30-yard")!;

export const metadata: Metadata = {
  title: "Roll-Off Dumpster Rental — 20 & 30 Yard | Sizes & Pricing",
  description:
    "Pick the right roll-off dumpster for your job. Compare 20 and 30-yard C&D and heavy-duty concrete rentals from Hoopers Construction Services — flat-rate pricing across Central Florida.",
  alternates: { canonical: `${SITE.url}/dumpsters` },
};

const FAQS = [
  {
    q: "What's included in the flat rate?",
    a: "Delivery, pickup, your rental window and a set tonnage allowance. A 5% gas surcharge applies to all dumpster rentals. Overages are billed per ton at posted rates — no surprises.",
  },
  {
    q: "How long can I keep the dumpster?",
    a: "Residential rentals include 14 days (2 weeks). Commercial rentals are on 30-day terms. Need it longer? Just ask — extensions are billed at a low daily rate.",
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
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Sizes & Pricing" }]}
        eyebrow="Roll-off dumpsters"
        title="Dumpster sizes & flat-rate pricing"
        lead={
          <>
            Our 20 and 30-yard roll-offs and heavy-duty concrete cans cover everything
            from a single garage cleanout to a full apartment build. Every price below
            includes delivery, pickup, dump fees, the rental window and a weight allowance —
            14 days for residential, 30 days for commercial. Concrete cans have no dump fee
            and no weight limit.
          </>
        }
        facts={[
          { k: "20-yard", v: `$${twenty.priceFrom}` },
          { k: "30-yard", v: `$${thirty.priceFrom}` },
          { k: "Rental", v: `${twenty.residentialDays} / ${twenty.commercialDays} days` },
          { k: "Extra ton", v: `$${PRICING_TERMS.overagePerTon}` },
          { k: "Gas surcharge", v: `${PRICING_TERMS.gasSurchargePct}%` },
        ]}
        image={{ src: "/images/work-30-yard-dumpsters-on-jobsite.jpg", alt: "Two branded Hoopers 30-yard roll-off dumpsters on a jobsite" }}
      >
        <Button href="/book" withArrow>Book a dumpster online</Button>
        <Button href={SITE.phoneHref} variant="dark" withPhone>{SITE.phone}</Button>
      </PageHero>

      <Section id="sizes" eyebrow="Compare sizes">
        <SectionHead title="Three containers. One flat price each." />
        <div className="mt-10">
          <DumpstersGrid />
        </div>
      </Section>

      <Section id="pricing" eyebrow="Pricing" tone="soft">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-8">
            <SectionHead title="Honest pricing, posted on the page." />
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/80">
              Overages are billed at <strong className="text-ink">${PRICING_TERMS.overagePerDay}/day</strong> past
              the rental and <strong className="text-ink">${PRICING_TERMS.overagePerTon}/ton</strong> over the
              included weight — nothing else.
            </p>
            <Reveal className="mt-8">
              <FeesTable />
            </Reveal>
            <h3 className="mt-12 font-display text-2xl font-extrabold tracking-tight text-ink">Which size do I need?</h3>
            <div className="mt-4">
              <SizeHelper />
            </div>
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <DispatchCard />
          </aside>
        </div>
      </Section>

      <Section id="what-goes-in" eyebrow="What goes in">
        <SectionHead
          title="What you can toss — and what needs a heads-up."
          intro="Pick the right can up front and the flat rate stays flat."
        />
        <div className="mt-10">
          <ItemsGuide />
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" tone="soft">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="h-display text-3xl md:text-5xl text-ink">The fine print, plain English.</h2>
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
