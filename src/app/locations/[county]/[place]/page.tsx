import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { DispatchCard } from "@/components/dispatch-card";
import { DUMPSTERS } from "@/lib/dumpsters";
import { JsonLd } from "@/components/json-ld";
import { QuickFacts } from "@/components/quick-facts";
import { localBusinessForPlaceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import {
  COUNTIES,
  getCounty,
  getPlace,
  PUBLISHED_PLACES,
  distanceFromHQ,
  nearbyPlaces,
} from "@/lib/places";
import { PSEO_SERVICES } from "@/lib/services-pseo";
import { isSurvivor } from "@/lib/pseo-survivors";
import { placeDossier } from "@/lib/local-facts";
import { LocalDossier } from "@/components/local-dossier";
import { SITE } from "@/lib/site";
import { ArrowRight } from "lucide-react";

type Params = { county: string; place: string };

export async function generateStaticParams() {
  return PUBLISHED_PLACES.map((p) => ({ county: p.county, place: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { county, place } = await params;
  const p = getPlace(place);
  const c = getCounty(county);
  if (!p || !c || p.county !== c.slug) return {};
  return {
    title: `${p.name}, FL — Roll-Off Dumpsters, Demolition & More`,
    description: `All services Hoopers offers in ${p.name}, ${c.name}: roll-off dumpsters, demolition, junk removal, fill dirt and crushed concrete. Flat-rate pricing, family-owned out of Brooksville.`,
    alternates: { canonical: `/locations/${c.slug}/${p.slug}` },
  };
}

export default async function PlaceHubPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { county, place } = await params;
  const p = getPlace(place);
  const c = getCounty(county);
  if (!p || !c || p.county !== c.slug) notFound();
  const miles = Math.round(distanceFromHQ(p));
  const nearby = nearbyPlaces(p, 8);
  const local = placeDossier(p);
  const twenty = DUMPSTERS.find((d) => d.slug === "20-yard");
  const thirty = DUMPSTERS.find((d) => d.slug === "30-yard");

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/locations", label: "Locations" },
          { href: `/locations/${c.slug}`, label: c.name },
          { label: p.name },
        ]}
        eyebrow={
          p.type === "cdp"
            ? "Census-designated place"
            : p.type === "community"
              ? "Unincorporated community"
              : `${p.type.charAt(0).toUpperCase() + p.type.slice(1)} in ${c.name}`
        }
        location={`~${miles} mi from Brooksville HQ`}
        title={<>{p.name}, FL</>}
        lead={local.lead}
        facts={[
          { k: "County", v: c.name.replace(" County", "") },
          { k: "From HQ", v: `~${miles} mi` },
          { k: "20-yard", v: twenty?.priceFrom ? `$${twenty.priceFrom}` : "Call" },
          { k: "30-yard", v: thirty?.priceFrom ? `$${thirty.priceFrom}` : "Call" },
        ]}
      >
        <Button href="/contact" variant="primary" withArrow>
          Get a quote for {p.name}
        </Button>
        <Button href={SITE.phoneHref} variant="dark" withPhone>
          {SITE.phone}
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-ink [&_p]:text-[17px] [&_p]:text-ink/80">
            <LocalDossier sections={local.sections} />
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <DispatchCard note={<>Dispatching to {p.name} from our Brooksville yard.</>} />
          </aside>
        </div>
      </Section>

      <Section tone="soft" eyebrow={`Services in ${p.name}`}>
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground max-w-3xl">
            Every service available in {p.name}.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PSEO_SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={isSurvivor(s.slug, p.slug) ? `/${s.slug}/${p.slug}` : `/${s.slug}`}
              className="group rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] hover:border-ink transition-colors duration-300"
            >
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink-muted font-mono">
                {s.category}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {s.longName} in {p.name}
              </h3>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed line-clamp-3">
                {s.promise}
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                Get pricing
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ">
        <h2 className="h-display text-3xl md:text-4xl text-foreground">{p.name} questions</h2>
        <dl className="mt-6 divide-y divide-line border-y border-line max-w-3xl">
          {local.faqs.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="text-lg font-semibold text-ink">{f.q}</dt>
              <dd className="mt-2 text-foreground/75 leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="dark" eyebrow="Nearby">
        <Reveal>
          <h2 className="h-display text-3xl md:text-4xl text-foreground">
            Other places near {p.name}.
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-x-4 gap-y-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
          {nearby.map((n) => (
            <Link
              key={n.slug}
              href={`/locations/${n.county}/${n.slug}`}
              className="text-sm text-foreground/80 hover:text-blue transition-colors py-1.5"
            >
              {n.name}
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <QuickFacts place={{ name: p.name, zip: p.zip, county: c.name }} />
      </Section>

      <JsonLd
        data={[
          faqSchema(local.faqs),
          localBusinessForPlaceSchema(p, `${SITE.url}/locations/${c.slug}/${p.slug}`),
          breadcrumbSchema([
            { name: "Home", url: SITE.url },
            { name: "Locations", url: `${SITE.url}/locations` },
            { name: c.name, url: `${SITE.url}/locations/${c.slug}` },
            { name: p.name, url: `${SITE.url}/locations/${c.slug}/${p.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Place",
            name: `${p.name}, FL`,
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: c.name,
            },
            geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
          },
        ]}
      />
    </>
  );
}
