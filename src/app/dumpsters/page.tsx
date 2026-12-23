import type { Metadata } from "next";
import { Section, SectionHead } from "@/components/ui/section";
import { DumpstersGrid } from "@/components/dumpsters-grid";
import { ItemsGuide } from "@/components/items-guide";
import { PricingBreakdown, SizeMatcher, BookingBand } from "@/components/pricing-sections";
import { PageHero } from "@/components/page-hero";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { DUMPSTERS } from "@/lib/dumpsters";
import { Button } from "@/components/ui/button";

const twenty = DUMPSTERS.find((d) => d.slug === "20-yard")!;
const thirty = DUMPSTERS.find((d) => d.slug === "30-yard")!;
const hd = DUMPSTERS.find((d) => d.slug === "20-yard-hd")!;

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
            Three sizes, one flat price each. Delivery, pickup, dump fees and your rental
            window are included — no quote form, no guessing.
          </>
        }
        facts={[
          { k: "20-yard", v: `$${twenty.priceFrom}` },
          { k: "30-yard", v: `$${thirty.priceFrom}` },
          { k: "Concrete can", v: `$${hd.priceFrom}` },
        ]}
        image={{ src: "/images/work-30-yard-dumpsters-on-jobsite.jpg", alt: "Two branded Hoopers 30-yard roll-off dumpsters on a jobsite" }}
      >
        <Button href="/book" withArrow>Book a dumpster online</Button>
        <Button href={SITE.phoneHref} variant="dark" withPhone>{SITE.phone}</Button>
      </PageHero>

      <Section id="sizes" eyebrow="Compare sizes">
        <SectionHead title="Pick your size." intro="Same 20 × 7 ft footprint on every can — the 30-yard just has taller walls." />
        <div className="mt-12">
          <DumpstersGrid />
        </div>
      </Section>

      <Section id="pricing" eyebrow="Pricing" tone="soft">
        <SectionHead title="What's in the price." intro="Everything you need is in the flat rate. Here's the short list of what can cost extra." />
        <div className="mt-12">
          <PricingBreakdown />
        </div>
      </Section>

      <Section id="which-size" eyebrow="Which size do I need?">
        <SectionHead title="Find your size by project." />
        <div className="mt-10">
          <SizeMatcher />
        </div>
      </Section>

      <Section id="what-goes-in" eyebrow="What goes in" tone="soft">
        <SectionHead
          title="What you can toss — and what needs a heads-up."
          intro="Pick the right can up front and the flat rate stays flat."
        />
        <div className="mt-10">
          <ItemsGuide />
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="h-display text-3xl md:text-5xl text-ink">Good to know before you book.</h2>
          </div>
          <div className="md:col-span-8">
            <Faq items={FAQS} />
          </div>
        </div>
      </Section>

      <BookingBand />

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
