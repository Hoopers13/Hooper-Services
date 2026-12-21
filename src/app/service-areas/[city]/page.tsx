import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/page-hero";
import { DispatchCard } from "@/components/dispatch-card";
import { DUMPSTERS } from "@/lib/dumpsters";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { DumpstersGrid } from "@/components/dumpsters-grid";
import { ProcessSteps } from "@/components/process-steps";
import { TrustBar } from "@/components/trust-bar";
import { Faq } from "@/components/faq";
import { QuickFacts } from "@/components/quick-facts";
import { QuoteForm } from "@/components/quote-form";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { CITIES, getCity } from "@/lib/cities";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { Check } from "lucide-react";

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  const title = `Dumpster Rental in ${city.name}, FL | Roll-Off, Demolition & Hauling`;
  const description = `Same- or next-day roll-off dumpster rental, demolition and site work in ${city.name}, ${city.county} County. Flat-rate pricing from Hoopers Construction Services — call ${SITE.phone}.`;
  return {
    title,
    description,
    alternates: { canonical: `${SITE.url}/service-areas/${city.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE.url}/service-areas/${city.slug}`,
    },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const cityFaqs = [
    {
      q: `How fast can I get a dumpster in ${city.name}?`,
      a: `Most ${city.name} drops are scheduled same- or next-business-day from our Brooksville yard. Call before 11am for the best chance of same-day service.`,
    },
    {
      q: `What size dumpster is best for a ${city.name} project?`,
      a: `For most cleanouts and remodels in ${city.name} the 20-yard is the sweet spot. New construction, additions, or roof tear-offs in ${city.name} go 30-yard. We'll size it on the call.`,
    },
    {
      q: `Do you handle demolition and excavation in ${city.name}?`,
      a: `Yes. Hoopers crews handle full demolition, interior strip-outs, foundation digs and lot clearing throughout ${city.name} and the broader ${city.county} County area — with on-site debris haul-off.`,
    },
    {
      q: `What does a dumpster rental cost in ${city.name}?`,
      a: `Flat-rate pricing varies by size, included tonnage and rental window. Call ${SITE.phone} or request a quote — most ${city.name} rentals are quoted in minutes.`,
    },
  ];

  const twenty = DUMPSTERS.find((d) => d.slug === "20-yard");
  const thirty = DUMPSTERS.find((d) => d.slug === "30-yard");

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/service-areas", label: "Service Areas" },
          { label: city.name },
        ]}
        eyebrow={`${city.county} County · Florida`}
        location={`${city.name}, FL`}
        title={<>Dumpster rental &amp; demolition in {city.name}</>}
        lead={city.intro}
        facts={[
          { k: "20-yard", v: twenty?.priceFrom ? `$${twenty.priceFrom}` : "Call" },
          { k: "30-yard", v: thirty?.priceFrom ? `$${thirty.priceFrom}` : "Call" },
          { k: "Rental", v: `${twenty?.residentialDays ?? 14} / ${twenty?.commercialDays ?? 30} days` },
          { k: "Delivery", v: "Same-day goal" },
        ]}
        image={{ src: "/images/citypages-15yd-hoopers-dumpster-driveway.jpg", alt: `Hoopers dumpster on a ${city.name} driveway` }}
      >
        <Button href={`/contact?city=${city.slug}`} size="lg" withArrow>
          Quote a {city.name} drop
        </Button>
        <Button href={SITE.phoneHref} variant="dark" size="lg" withPhone>
          {SITE.phone}
        </Button>
      </PageHero>

      <TrustBar />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <h2 className="h-display text-3xl md:text-5xl text-ink">What we do in {city.name}.</h2>
            <p className="mt-5 max-w-xl text-[17px] text-ink/75">
              Hoopers is the local crew {city.county} County contractors and
              homeowners call for clean, on-time service. Here&apos;s what we
              handle in {city.name}:
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="flex items-center gap-2 rounded-lg border border-line px-3 py-2.5 text-[15px] text-ink/85 hover:border-ink"
                  >
                    <Check className="h-4 w-4 shrink-0 text-blue" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>

            {city.neighborhoods.length > 0 && (
              <div className="mt-10">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted mb-3">
                  Neighborhoods we serve
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {city.neighborhoods.map((n) => (
                    <li key={n} className="rounded-full bg-ink-soft px-3 py-1.5 text-sm text-ink/85">{n}</li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <DispatchCard note={<>Dispatching to {city.name} from our Brooksville yard.</>} />
          </aside>
        </div>
      </Section>

      <Section eyebrow="Sizes & pricing" tone="soft">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-ink">
            Roll-off sizes available in {city.name}.
          </h2>
        </Reveal>
        <div className="mt-10">
          <DumpstersGrid />
        </div>
      </Section>

      <Section eyebrow="How it works">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-ink">
            Booking a dumpster in {city.name}.
          </h2>
        </Reveal>
        <div className="mt-10">
          <ProcessSteps />
        </div>
      </Section>

      <Section eyebrow="FAQ" tone="soft">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="h-display text-3xl md:text-5xl text-ink">
              {city.name} questions, answered.
            </h2>
          </div>
          <div className="md:col-span-8">
            <Faq items={cityFaqs} />
          </div>
        </div>
      </Section>

      <Section eyebrow={`Get a ${city.name} quote`}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-display text-3xl md:text-5xl text-ink">
              Ready to drop?
            </h2>
            <p className="mt-4 text-ink/75 max-w-md">
              Tell us your {city.name} address and project. We&apos;ll quote in
              minutes and book your drop window.
            </p>
            <div className="mt-8 flex gap-3 flex-wrap">
              <Button href={SITE.phoneHref} variant="dark" withPhone>
                {SITE.phone}
              </Button>
              <Button href="/book" withArrow>
                Book online
              </Button>
            </div>
          </div>
          <QuoteForm defaultCity={city.slug} defaultService="roll-off-dumpsters" />
        </div>
      </Section>

      <Section>
        <QuickFacts
          serviceLabel="Roll-Off Dumpster Rental, Demolition & Hauling"
          place={{ name: city.name, county: `${city.county} County` }}
        />
      </Section>

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: SITE.url },
            { name: "Service Areas", url: `${SITE.url}/service-areas` },
            { name: city.name, url: `${SITE.url}/service-areas/${city.slug}` },
          ]),
          serviceSchema({
            name: `Roll-Off Dumpster Rental in ${city.name}, FL`,
            description: `Same- or next-day roll-off dumpster rental, demolition and site work in ${city.name}, ${city.county} County, Florida.`,
            url: `${SITE.url}/service-areas/${city.slug}`,
            areaServed: `${city.name}, FL`,
          }),
          faqSchema(cityFaqs),
        ]}
      />
    </>
  );
}
