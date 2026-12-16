import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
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
import { ArrowRight, MapPin } from "lucide-react";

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
    description: `All services Hoopers offers in ${p.name}, ${c.name}: roll-off dumpsters, demolition, junk removal, fill dirt and crushed concrete. Same-day delivery goal.`,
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

  return (
    <>
      <Section tone="dark" className="pt-32 md:pt-40">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.18em] text-foreground/60">
              <Link href="/locations" className="hover:text-brand">Locations</Link>
              {" / "}
              <Link href={`/locations/${c.slug}`} className="hover:text-brand">
                {c.name}
              </Link>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-blue-300 font-mono">
              <MapPin className="h-3.5 w-3.5" />
              {p.type === "cdp"
                ? "Census-designated place"
                : p.type === "community"
                  ? "Unincorporated community"
                  : `${p.type.charAt(0).toUpperCase() + p.type.slice(1)} in ${c.name}`}
              {" · "}
              ~{miles} mi from Brooksville HQ
            </div>
            <h1 className="mt-3 h-display text-5xl md:text-7xl text-foreground">
              {p.name}, FL
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/85 leading-relaxed">
              {local.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary" withArrow>
                Get a quote for {p.name}
              </Button>
              <Button href={SITE.phoneHref} variant="blue" withPhone>
                {SITE.phone}
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section tone="soft">
        <LocalDossier sections={local.sections} />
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
              className="group rounded-2xl border border-line bg-ink-elevated p-6 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[var(--shadow-lift)] transition-all duration-300"
            >
              <div className="text-[10px] uppercase tracking-[0.18em] text-blue-300 font-mono">
                {s.category}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {s.longName} in {p.name}
              </h3>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed line-clamp-3">
                {s.promise}
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Get pricing
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="dark" eyebrow="FAQ">
        <h2 className="h-display text-3xl md:text-4xl text-foreground">{p.name} questions</h2>
        <dl className="mt-6 divide-y divide-line border-y border-line max-w-3xl">
          {local.faqs.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-semibold text-foreground">{f.q}</dt>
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
              className="text-sm text-foreground/80 hover:text-brand transition-colors py-1.5"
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
