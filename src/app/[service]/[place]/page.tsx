import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { QuickFacts } from "@/components/quick-facts";
import { LocalDossier } from "@/components/local-dossier";
import {
  localBusinessForPlaceSchema,
  faqSchema,
  breadcrumbSchema,
  graph,
} from "@/lib/schema";
import {
  getPlace,
  getCounty,
  distanceFromHQ,
  nearbyPlaces,
} from "@/lib/places";
import { PSEO_SERVICES, getPseoService } from "@/lib/services-pseo";
import { isSurvivor, survivorParams } from "@/lib/pseo-survivors";
import {
  buildTitle,
  buildMetaDescription,
  buildPageContent,
} from "@/lib/pseo";
import { SITE } from "@/lib/site";
import { PseoIconSprite, Ico } from "@/components/pseo-icons";

type Params = { service: string; place: string };

// any content/pool edits surface to crawlers within the hour. Draws are
// deterministically seeded, so metadata, canonicals, and internal links stay
// stable across revalidations (Layer-7 invariant) — only edited copy changes.
export const revalidate = 3600;

// Only impression-earning survivors (+ core allowlist) are prerendered; the
export async function generateStaticParams(): Promise<Params[]> {
  return survivorParams();
}

// NOTE: do NOT set `dynamicParams = false` here. Vercel's Next.js builder
// fails with "Unable to find lambda for route" on large dynamic catch-alls
// when no fallback function is emitted. Default (true) keeps the lambda
// fallback. Non-survivor combos never reach it: proxy.ts 308-redirects
// them to the service hub before routing (Google-sanctioned consolidation),
// and the page still calls `notFound()` for unknown service/place combos.

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { service, place } = await params;
  const s = getPseoService(service);
  const p = getPlace(place);
  if (!s || !p) return {};
  return {
    title: buildTitle(s, p),
    description: buildMetaDescription(s, p),
    alternates: { canonical: `/${s.slug}/${p.slug}` },
    openGraph: {
      title: buildTitle(s, p),
      description: buildMetaDescription(s, p),
      url: `${SITE.url}/${s.slug}/${p.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePlacePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { service, place } = await params;
  const s = getPseoService(service);
  const p = getPlace(place);
  if (!s || !p) notFound();

  const county = getCounty(p.county);
  const miles = Math.round(distanceFromHQ(p));
  const {
    localAnswer,
    localSections,
    subheadline,
    paragraphs,
    painPoints,
    benefits,
    process,
    useCases,
    geoBlocks,
    authority,
    closing,
    faq,
  } = buildPageContent(s, p);
  const nearby = nearbyPlaces(p, 12).filter((n) => isSurvivor(s.slug, n.slug)).slice(0, 8);

  const h1 = `${s.longName} in ${p.name}, FL`;
  const otherServices = PSEO_SERVICES.filter((x) => x.slug !== s.slug).slice(0, 6);

  // Structured price for the Service Offer — parsed from the visible pricing
  // copy so schema always matches what's on the page (no price mismatch flag).
  const priceMatch = s.pricing?.match(/\$([\d,]+)/);
  const priceValue = priceMatch ? priceMatch[1].replace(/,/g, "") : null;

  return (
    <>
      <PseoIconSprite />
      {/* Hero — compact for fast LCP on programmatic pages */}
      <Section tone="dark" className="pt-32 md:pt-36 pb-12 md:pb-16 mesh-bg">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.18em] text-foreground/60">
            <Link href="/" className="hover:text-brand">Home</Link>
            {" / "}
            <Link href={`/${s.slug}`} className="hover:text-brand">
              {s.longName}
            </Link>
            {" / "}
            <span className="text-foreground/80">{p.name}</span>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-blue-300 font-mono">
            <Ico name="map-pin" className="h-3.5 w-3.5" />
            {p.name}, FL · ~{miles} mi from Brooksville HQ
          </div>
          <h1 className="mt-3 h-display text-4xl md:text-6xl lg:text-7xl text-white">
            {h1}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-foreground/85 leading-relaxed" data-speakable>
            {localAnswer}
          </p>
          <p className="mt-3 text-base text-foreground/70 leading-relaxed">
            {s.promise}
          </p>
          <p className="mt-3 text-base md:text-lg text-foreground/70 leading-relaxed">
            {subheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <Button href="/contact" variant="primary" withArrow>
              Get a quote for {p.name}
            </Button>
            <Button href={SITE.phoneHref} variant="blue" withPhone>
              {SITE.phone}
            </Button>
            {s.pricing && (
              <div className="ml-1 rounded-full border border-line-strong bg-background/50 backdrop-blur px-4 py-2 text-sm text-foreground/85">
                <span className="font-semibold text-brand">{s.pricing}</span>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Body + proof */}
      <Section tone="soft" className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <LocalDossier sections={localSections} />
            <div className="prose prose-invert max-w-none mt-10">
              {paragraphs.map((para, i) => (
                <p key={i} className="text-foreground/85 text-lg leading-relaxed mb-5" data-speakable={i === 0 ? "" : undefined}>
                  {para}
                </p>
              ))}
            </div>

            {/* Pain points */}
            <div className="mt-10 rounded-2xl border border-line bg-ink-soft p-7">
              <h2 className="text-xl font-semibold text-foreground">
                Sound familiar in {p.name}?
              </h2>
              <ul className="mt-5 space-y-3">
                {painPoints.map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <Ico name="alert" className="h-5 w-5 text-brand/80 shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="mt-8 rounded-2xl border border-line bg-ink-elevated p-7">
              <h2 className="text-xl font-semibold text-foreground">
                Why {p.name} books Hoopers
              </h2>
              <ul className="mt-5 space-y-3">
                {benefits.map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <Ico name="check" className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                    <span className="text-foreground/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How it works — ordered process pillar */}
            <div className="mt-8 rounded-2xl border border-line bg-ink-soft p-7">
              <h2 className="text-xl font-semibold text-foreground">
                How your {p.name} {s.name.toLowerCase()} job goes
              </h2>
              <ol className="mt-5 space-y-4">
                {process.map((step, i) => (
                  <li key={step} className="flex gap-4 items-start">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-sm font-semibold text-brand">
                      {i + 1}
                    </span>
                    <span className="text-foreground/80 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Use cases — entity-scoped projects pillar */}
            <div className="mt-8 rounded-2xl border border-line bg-ink-elevated p-7">
              <h2 className="text-xl font-semibold text-foreground">
                {s.name} projects we handle in {p.name}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {useCases.map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <Ico name="wrench" className="h-4 w-4 text-brand/80 shrink-0 mt-1" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Geo relevance */}
            <div className="mt-8 rounded-2xl border border-line bg-ink-elevated p-7">
              <h2 className="text-xl font-semibold text-foreground">
                Serving {p.name}, {county?.name ?? "Central Florida"} County
              </h2>
              <div className="mt-4 space-y-3 text-foreground/80 leading-relaxed">
                {geoBlocks.map((g) => (
                  <p key={g}>{g}</p>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-10">
              <h2 className="h-display text-3xl md:text-4xl text-foreground">
                {p.name} FAQs
              </h2>
              <dl className="mt-6 divide-y divide-line border-y border-line" data-speakable>
                {faq.map((f, i) => (
                  <div key={i} className="py-5">
                    <dt className="font-semibold text-foreground">{f.q}</dt>
                    <dd className="mt-2 text-foreground/75 leading-relaxed">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Closing CTA copy */}
            <p className="mt-10 text-lg text-foreground/85 leading-relaxed">
              {closing}
            </p>
          </article>

          {/* CTA rail */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="rounded-2xl border border-line-strong bg-ink-elevated p-6 shadow-[var(--shadow-lift)]">
                <div className="text-xs uppercase tracking-[0.18em] text-brand font-mono">
                  Talk to dispatch
                </div>
                <div className="mt-2 h-display text-4xl text-white">{SITE.phone}</div>
                <p className="mt-3 text-sm text-foreground/70">
                  Family-owned. Same-day delivery goal across {county?.name ?? "Central Florida"} County.
                </p>
                <div className="mt-5 flex flex-col gap-2">
                  <Button href={SITE.phoneHref} variant="primary" withPhone>
                    Call now
                  </Button>
                  <Button href="/contact" variant="blue" withArrow>
                    Get a written quote
                  </Button>
                </div>
              </div>

              {/* Authority */}
              <div className="rounded-2xl border border-line bg-ink-soft p-6">
                <h3 className="text-sm font-semibold text-foreground">
                  Why trust Hoopers
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {authority.map((a) => (
                    <li key={a} className="flex gap-2.5 items-start text-sm text-foreground/75">
                      <Ico name="shield" className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-ink-soft p-6">
                <h3 className="text-sm font-semibold text-foreground">
                  Other services in {p.name}
                </h3>
                <ul className="mt-4 space-y-2">
                  {otherServices.map((os) => (
                    <li key={os.slug}>
                      <Link
                        href={`/${os.slug}/${p.slug}`}
                        className="text-sm text-foreground/75 hover:text-brand inline-flex items-center gap-1.5"
                      >
                        <Ico name="arrow-right" className="h-3.5 w-3.5 text-brand" />
                        {os.longName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {nearby.length > 0 && (
      <Section tone="dark" eyebrow="Nearby">
        <h2 className="h-display text-3xl md:text-4xl text-foreground">
          {s.name} in places near {p.name}.
        </h2>
        <div className="mt-8 grid gap-x-4 gap-y-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
          {nearby.map((n) => (
            <Link
              key={n.slug}
              href={`/${s.slug}/${n.slug}`}
              className="text-sm text-foreground/80 hover:text-brand transition-colors py-1.5 inline-flex items-center gap-1.5"
            >
              <Ico name="phone" className="h-3 w-3 text-brand/60" />
              {s.name} — {n.name}
            </Link>
          ))}
        </div>
      </Section>
      )}

      <Section>
        <QuickFacts
          serviceLabel={s.longName}
          place={{ name: p.name, zip: p.zip, county: getCounty(p.county)?.name }}
        />
      </Section>

      <JsonLd
        data={graph([
          localBusinessForPlaceSchema(p, `${SITE.url}/${s.slug}/${p.slug}`),
          breadcrumbSchema([
            { name: "Home", url: SITE.url },
            { name: s.longName, url: `${SITE.url}/${s.slug}` },
            { name: `${s.name} in ${p.name}`, url: `${SITE.url}/${s.slug}/${p.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${s.longName} in ${p.name}, FL`,
            provider: { "@id": `${SITE.url}/#org` },
            url: `${SITE.url}/${s.slug}/${p.slug}`,
            areaServed: {
              "@type": "Place",
              name: `${p.name}, FL`,
              geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
            },
            description: s.promise,
            serviceType: s.longName,
            ...(priceValue
              ? {
                  offers: {
                    "@type": "Offer",
                    priceCurrency: "USD",
                    price: priceValue,
                    availability: "https://schema.org/InStock",
                    url: `${SITE.url}/${s.slug}/${p.slug}`,
                  },
                }
              : {}),
          },
          {
            "@context": "https://schema.org",
            "@type": "Place",
            name: `${p.name}, FL`,
            geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
            ...(county
              ? {
                  containedInPlace: {
                    "@type": "AdministrativeArea",
                    name: `${county.name} County, FL`,
                  },
                }
              : {}),
          },
          faqSchema(faq),
        ])}
      />
    </>
  );
}
