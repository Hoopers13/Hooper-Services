import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/section";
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
import { asset } from "@/lib/media";
import { Check, MapPin } from "lucide-react";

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

  return (
    <>
      <Section eyebrow={`${city.county} County · Florida`} tone="dark" className="pt-32 md:pt-40">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-brand mb-4">
            <MapPin className="h-4 w-4" /> {city.name}, FL
          </div>
          <h1 className="h-display text-5xl md:text-7xl text-foreground max-w-4xl">
            Dumpster rental &amp; demolition in <span className="text-brand">{city.name}</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/75">{city.intro}</p>
          <div className="mt-8 flex gap-3 flex-wrap">
            <Button href={`/contact?city=${city.slug}`} size="lg" withArrow>
              Quote a {city.name} drop
            </Button>
            <Button href={SITE.phoneHref} variant="outline" size="lg" withPhone>
              {SITE.phone}
            </Button>
          </div>
        </Reveal>
      </Section>

      <TrustBar />

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7">
            <h2 className="h-display text-3xl md:text-5xl text-foreground">
              What we do in {city.name}.
            </h2>
            <p className="mt-5 text-foreground/75 max-w-xl">
              Hoopers is the local crew {city.county} County contractors and
              homeowners call for clean, on-time service. Here&apos;s what we
              handle in {city.name}:
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug} className="flex gap-2 text-foreground/80">
                  <Check className="h-5 w-5 text-brand mt-0.5 shrink-0" />
                  <Link href={`/services#${s.slug}`} className="hover:text-brand">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>

            {city.neighborhoods.length > 0 && (
              <div className="mt-10">
                <h3 className="text-sm uppercase tracking-[0.18em] text-brand mb-3">
                  Neighborhoods we serve
                </h3>
                <p className="text-foreground/70">
                  {city.neighborhoods.join(" · ")}
                </p>
              </div>
            )}
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line-strong">
              <Image
                src={asset("/images/citypages-15yd-hoopers-dumpster-driveway.jpg")}
                alt={`Hoopers dumpster on a ${city.name} driveway`}
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs uppercase tracking-[0.18em] text-brand">{city.county} County</p>
                <p className="mt-1 text-lg font-semibold">{city.name}, FL</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Sizes" tone="soft">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground">
            Roll-off sizes available in {city.name}.
          </h2>
        </Reveal>
        <div className="mt-10">
          <DumpstersGrid />
        </div>
      </Section>

      <Section eyebrow="How it works" tone="dark">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground">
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
            <h2 className="h-display text-3xl md:text-5xl text-foreground">
              {city.name} questions, answered.
            </h2>
          </div>
          <div className="md:col-span-8">
            <Faq items={cityFaqs} />
          </div>
        </div>
      </Section>

      <Section eyebrow={`Get a ${city.name} quote`} tone="dark">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-display text-3xl md:text-5xl text-foreground">
              Ready to drop?
            </h2>
            <p className="mt-4 text-foreground/75 max-w-md">
              Tell us your {city.name} address and project. We&apos;ll quote in
              minutes and book your drop window.
            </p>
            <div className="mt-8 flex gap-3 flex-wrap">
              <Button href={SITE.phoneHref} withPhone>
                {SITE.phone}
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
