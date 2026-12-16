import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { graph, breadcrumbSchema } from "@/lib/schema";
import { COUNTIES, placesByCounty } from "@/lib/places";
import { PSEO_SERVICES, getPseoService } from "@/lib/services-pseo";
import { SITE } from "@/lib/site";
import { getFrozenService } from "@/content/frozen-services";
import { faqSchema } from "@/lib/schema";
import { ArrowRight, MapPin } from "lucide-react";

type Params = { service: string };

export async function generateStaticParams() {
  return PSEO_SERVICES.map((s) => ({ service: s.slug }));
}

// Service silo hub: links up to every /[service]/[place] leaf so the whole
// silo is one click from the hub (zero orphans, shallow crawl depth).
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { service } = await params;
  const s = getPseoService(service);
  if (!s) return {};
  const frozen = getFrozenService(s.slug);
  return {
    title: frozen?.title ?? `${s.longName} in Central Florida`,
    description:
      frozen?.description ??
      `${s.promise} One page for this service, dispatched from our Brooksville yard across ${COUNTIES.length} Central Florida counties.`,
    alternates: { canonical: `/${s.slug}` },
    openGraph: {
      title: frozen?.title ?? `${s.longName} — Central Florida`,
      description: frozen?.description ?? s.promise,
      url: `${SITE.url}/${s.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceHubPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { service } = await params;
  const s = getPseoService(service);
  if (!s) notFound();
  const frozen = getFrozenService(s.slug);
  if (!frozen) notFound();

  const otherServices = PSEO_SERVICES.filter((x) => x.slug !== s.slug).slice(0, 6);

  return (
    <>
      <Section tone="dark" className="pt-32 md:pt-40 mesh-bg">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.18em] text-foreground/60">
              <Link href="/" className="hover:text-brand">Home</Link>
              {" / "}
              <Link href="/services" className="hover:text-brand">Services</Link>
              {" / "}
              <span className="text-foreground/80">{s.longName}</span>
            </div>
            <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-blue-300 font-mono">
              <MapPin className="h-3.5 w-3.5" />
              Central Florida · Brooksville HQ
            </div>
            <h1 className="mt-3 h-display text-4xl md:text-6xl lg:text-7xl text-foreground">
              {frozen.h1}
            </h1>
            <p data-speakable className="speakable mt-6 text-lg md:text-xl text-foreground/85 leading-relaxed">
              {frozen.lead}
            </p>
            <p className="mt-4 text-sm text-foreground/60">Updated {frozen.updated}.</p>
            {s.proof?.length > 0 && (
              <ul className="mt-6 grid gap-2 sm:grid-cols-2 max-w-2xl">
                {s.proof.map((point) => (
                  <li key={point} className="flex gap-2.5 items-start text-sm text-foreground/80">
                    <ArrowRight className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-8 flex flex-wrap gap-3 items-center">
              <Button href="/contact" variant="primary" withArrow>
                Get a quote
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
        </Reveal>
      </Section>

      <Section tone="soft">
        <article className="max-w-3xl">
          {frozen.sections.map((section) => (
            <div key={section.heading} className="mt-10 first:mt-0">
              <h2 className="h-display text-2xl md:text-4xl text-foreground">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="mt-4 text-base text-foreground/80 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
          <h2 className="mt-12 h-display text-2xl md:text-4xl text-foreground">Questions</h2>
          <div className="mt-6 space-y-6">
            {frozen.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="text-lg font-semibold text-foreground">{faq.q}</h3>
                <p className="mt-2 text-base text-foreground/80 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <nav className="mt-10 flex flex-wrap gap-3" aria-label="Related">
            {frozen.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-brand hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </article>
      </Section>

      {/* County directory: next click into the location guide, not a second copy of this service. */}
      <Section tone="soft" eyebrow="Where we serve">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground max-w-3xl">
            Where this crew runs.
          </h2>
        </Reveal>
        <div className="mt-10 space-y-10">
          {COUNTIES.map((c) => {
            const places = placesByCounty(c.slug);
            return (
              <div key={c.slug}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-300 font-mono">
                  <Link href={`/locations/${c.slug}`} className="hover:text-brand">
                    {c.name}
                  </Link>
                </h3>
                <div className="mt-4 grid gap-x-4 gap-y-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {places.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/locations/${p.county}/${p.slug}`}
                      className="text-foreground/80 hover:text-brand transition-colors py-1.5 text-[15px]"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
                <p className="mt-3 text-sm text-foreground/65 leading-relaxed max-w-3xl">{c.blurb}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Sibling services — controlled cross-silo bridge */}
      <Section tone="dark" eyebrow="Other services">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {otherServices.map((os) => (
            <Link
              key={os.slug}
              href={`/${os.slug}`}
              className="group rounded-2xl border border-line bg-ink-soft p-6 hover:-translate-y-1 hover:border-brand/60 transition-all duration-300"
            >
              <div className="text-xs uppercase tracking-[0.18em] text-blue-300 font-mono">
                {os.category}
              </div>
              <h3 className="mt-2 text-xl font-semibold text-foreground">
                {os.longName}
              </h3>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
                {os.promise}
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Read this service <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <JsonLd
        data={graph([
          breadcrumbSchema([
            { name: "Home", url: SITE.url },
            { name: "Services", url: `${SITE.url}/services` },
            { name: s.longName, url: `${SITE.url}/${s.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: frozen.h1,
            provider: { "@id": `${SITE.url}/#org` },
            url: `${SITE.url}/${s.slug}`,
            description: frozen.lead,
            serviceType: s.longName,
            areaServed: COUNTIES.map((c) => ({
              "@type": "AdministrativeArea",
              name: `${c.name}, FL`,
            })),
          },
          faqSchema(frozen.faqs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${s.longName} — cities served`,
            itemListElement: COUNTIES.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `${s.name} in ${c.name}, FL`,
              url: `${SITE.url}/locations/${c.slug}`,
            })),
          },
        ])}
      />
    </>
  );
}
