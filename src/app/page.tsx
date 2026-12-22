import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Phone } from "lucide-react";
import { Section, SectionHead } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { ServicesGrid } from "@/components/services-grid";
import { DumpstersGrid, FeesTable } from "@/components/dumpsters-grid";
import { ItemsGuide, SizeHelper } from "@/components/items-guide";
import { PriceChecker } from "@/components/price-checker";
import { CityFinder } from "@/components/city-finder";
import { ProcessSteps } from "@/components/process-steps";
import { TrustBar } from "@/components/trust-bar";
import { Reveal } from "@/components/reveal";
import { Faq } from "@/components/faq";
import { QuickFacts } from "@/components/quick-facts";
import { WorkGallery } from "@/components/work-gallery";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { asset } from "@/lib/media";
import { SITE } from "@/lib/site";
import { CITIES } from "@/lib/cities";

const HOME_FAQS = [
  {
    q: "How fast can you drop a dumpster?",
    a: "Most orders are scheduled for same- or next-business-day delivery across Hernando, Pasco, Citrus, Hillsborough and Pinellas counties. Call before 11am for the best chance of same-day service.",
  },
  {
    q: "What size dumpster do I need?",
    a: "Full-house cleanouts, remodels and most roof tear-offs fit our 20-yard. New construction, additions and large commercial debris call for a 30-yard. Not sure? Tell us what you're tackling and we'll size it right.",
  },
  {
    q: "Do you offer flat-rate pricing?",
    a: "Yes — every quote is a flat rate that includes delivery, pickup, a set rental window and an included tonnage allowance. Dumpster rentals add a 5% gas surcharge, shown up front. No mystery fees, no per-pound surprises.",
  },
  {
    q: "Can the dumpster sit on my driveway?",
    a: "Absolutely. We use driveway-safe placement with boards under the rails on request. Our drivers are pros at tight residential drops.",
  },
  {
    q: "Do you handle full demolition projects?",
    a: "Yes. From garage and pool-deck tear-downs to full single-family demolition and selective commercial strip-outs, we run the excavators, skid-steers and haul-off in-house.",
  },
];

// Lightweight city list for the client-side finder (keeps intros out of the bundle)
const FINDER_CITIES = CITIES.map((c) => ({ slug: c.slug, name: c.name, county: c.county, zip: c.zip }));

const JUMP = [
  { href: "#sizes", label: "Sizes & prices" },
  { href: "#what-goes-in", label: "What goes in" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#services", label: "Services" },
  { href: "#areas", label: "Service areas" },
  { href: "#faq", label: "FAQ" },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <Container className="grid gap-10 py-10 md:py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="label-tick text-ink-muted">Brooksville · Spring Hill · Tampa Bay</p>
            <h1 className="mt-5 h-display text-[44px] leading-[0.98] sm:text-6xl lg:text-7xl text-ink">
              Heavy work, <span className="text-gradient-brand">done right.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-ink/80">
              Roll-off dumpsters, demolition and site work from a family-owned
              Brooksville crew. Real flat-rate prices on the page — no ZIP code
              form, no runaround.
            </p>
            <ul className="mt-6 grid max-w-xl gap-2 sm:grid-cols-2">
              {[
                "Delivery, pickup & dump fees included",
                "Same-day delivery goal",
                "14 days residential · 30 commercial",
                "Local dispatch — a person answers",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 text-[15px] font-medium text-ink/85">
                  <Check className="h-4 w-4 shrink-0 text-blue" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex h-14 items-center gap-2 rounded-lg bg-brand px-7 text-base font-semibold text-white hover:bg-brand-600"
              >
                <CalendarDays className="h-5 w-5" /> Book a dumpster
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex h-14 items-center gap-2 rounded-lg bg-ink px-7 text-base font-semibold text-white hover:bg-ink-2"
              >
                <Phone className="h-5 w-5" /> {SITE.phone}
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-ink-soft shadow-[var(--shadow-lift)]">
              <Image
                src={asset("/images/hero-white-truck.jpg")}
                alt="Hoopers new white roll-off truck setting a dumpster"
                fill
                priority
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover object-[70%_50%]"
              />
            </div>
            <PriceChecker className="relative -mt-24 mx-3 sm:mx-8 lg:absolute lg:-bottom-10 lg:-left-8 lg:mx-0 lg:mt-0 lg:w-[360px]" />
          </div>
        </Container>
      </section>

      {/* Jump links — scan the page in one tap */}
      <nav aria-label="On this page" className="border-b border-line bg-white lg:pt-10">
        <Container className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {JUMP.map((j) => (
            <a
              key={j.href}
              href={j.href}
              className="shrink-0 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink/80 hover:border-ink hover:text-ink"
            >
              {j.label}
            </a>
          ))}
        </Container>
      </nav>

      <TrustBar />

      {/* ---------- Sizes & pricing ---------- */}
      <Section id="sizes" eyebrow="Sizes & pricing">
        <SectionHead
          title="Pick a size. See the price. Book it."
          intro="Three containers, flat rates, and every fee printed below — so you can compare before you call anyone."
        />
        <div className="mt-10">
          <DumpstersGrid />
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">Every fee, in plain English</h3>
            <FeesTable className="mt-4" />
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">Which size do I need?</h3>
            <div className="mt-4">
              <SizeHelper />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- What goes in ---------- */}
      <Section id="what-goes-in" eyebrow="What goes in" tone="soft">
        <SectionHead
          title="What you can toss — and what needs a heads-up."
          intro="Pick the right can up front and the flat rate stays flat."
        />
        <div className="mt-10">
          <ItemsGuide />
        </div>
      </Section>

      {/* ---------- How it works ---------- */}
      <Section id="how-it-works" eyebrow="How it works">
        <SectionHead title="From phone call to haul-away in three steps." />
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </Section>

      {/* ---------- Services ---------- */}
      <Section id="services" eyebrow="Services" tone="paper">
        <SectionHead
          title="Dumpsters, demolition and site work — one crew."
          intro="Roll-offs, tear-downs, land clearing and material delivery, run in-house from our Brooksville yard."
          action={
            <Link href="/services" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue hover:underline">
              All services <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="mt-10">
          <ServicesGrid />
        </div>
      </Section>

      {/* ---------- Recent work ---------- */}
      <Section id="our-work" eyebrow="On the job">
        <SectionHead
          title="Real jobs. Real crews. Our trucks."
          intro="Every photo is a Hoopers truck, a Hoopers can, or a Hoopers operator on a Central Florida jobsite."
        />
        <div className="mt-10">
          <WorkGallery />
        </div>
      </Section>

      {/* ---------- Service areas ---------- */}
      <Section id="areas" eyebrow="Service areas" tone="soft">
        <SectionHead
          title="Do we deliver to you?"
          intro="Trucks roll daily from 16297 Cortez Blvd in Brooksville across Hernando, Pasco, Citrus, Hillsborough and Pinellas counties."
          action={
            <Link href="/locations" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue hover:underline">
              All 100+ communities A–Z <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="mt-10">
          <CityFinder cities={FINDER_CITIES} />
        </div>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section id="faq" eyebrow="FAQ">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-display text-3xl md:text-5xl text-ink">Quick answers, straight up.</h2>
            <p className="mt-4 text-ink/75">
              Don&apos;t see your question? Call{" "}
              <a href={SITE.phoneHref} className="font-semibold text-blue hover:underline">
                {SITE.phone}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <Faq items={HOME_FAQS} />
            <QuickFacts />
          </div>
        </div>
      </Section>

      {/* ---------- Closing CTA ---------- */}
      <section className="on-dark relative overflow-hidden">
        <div className="h-2 hazard" aria-hidden />
        <Container className="grid gap-8 py-16 md:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="h-display text-4xl md:text-6xl text-white">Ready to get the box on the ground?</h2>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              Book online in a couple of minutes, or call and dispatch will size it with you.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/book"
              className="inline-flex h-14 items-center gap-2 rounded-lg bg-brand px-7 text-base font-semibold text-white hover:bg-brand-600"
            >
              <CalendarDays className="h-5 w-5" /> Book online
            </Link>
            <a
              href={SITE.phoneHref}
              className="inline-flex h-14 items-center gap-2 rounded-lg border border-white/25 px-7 text-base font-semibold text-white hover:border-brand-300 hover:text-brand-300"
            >
              <Phone className="h-5 w-5" /> {SITE.phone}
            </a>
          </div>
        </Container>
      </section>

      <JsonLd data={faqSchema(HOME_FAQS)} />
    </>
  );
}
