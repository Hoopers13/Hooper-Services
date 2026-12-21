import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section, SectionHead } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { DispatchCard } from "@/components/dispatch-card";
import { JsonLd } from "@/components/json-ld";
import { graph, breadcrumbSchema } from "@/lib/schema";
import { COUNTIES, placesByCounty } from "@/lib/places";
import { PSEO_SERVICES, getPseoService } from "@/lib/services-pseo";
import { SITE } from "@/lib/site";
import { getFrozenService } from "@/content/frozen-services";
import { faqSchema } from "@/lib/schema";
import { ArrowRight, Check } from "lucide-react";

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
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { label: s.longName },
        ]}
        location="Central Florida · Brooksville HQ"
        title={frozen.h1}
        lead={frozen.lead}
        updated={frozen.updated}
      >
        <Button href="/contact" variant="primary" withArrow>
          Get a quote
        </Button>
        <Button href={SITE.phoneHref} variant="dark" withPhone>
          {SITE.phone}
        </Button>
        {s.pricing && (
          <span className="inline-flex items-center rounded-lg border border-line-strong bg-white px-4 py-2.5 text-sm font-semibold text-ink">
            {s.pricing}
          </span>
        )}
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <article className="min-w-0 lg:col-span-8">
            {s.proof?.length > 0 && (
              <div className="rounded-2xl border border-line bg-ink-soft p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">At a glance</p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {s.proof.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[15px] text-ink/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {frozen.sections.length > 2 && (
              <nav aria-label="On this page" className="mt-8 rounded-2xl border border-line p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">On this page</p>
                <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
                  {frozen.sections.map((section, i) => (
                    <li key={section.heading}>
                      <a href={`#s-${i + 1}`} className="text-[15px] text-blue hover:underline">
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#questions" className="text-[15px] text-blue hover:underline">Questions</a>
                  </li>
                </ol>
              </nav>
            )}

            {frozen.sections.map((section, i) => (
              <section key={section.heading} id={`s-${i + 1}`} className="mt-12 scroll-mt-24">
                <h2 className="h-display text-2xl md:text-4xl text-ink">{section.heading}</h2>
                <div className="prose-clear mt-4 text-[17px]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <section id="questions" className="mt-14 scroll-mt-24">
              <h2 className="h-display text-2xl md:text-4xl text-ink">Questions</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {frozen.faqs.map((faq) => (
                  <div key={faq.q} className="py-5">
                    <dt className="text-lg font-semibold text-ink">{faq.q}</dt>
                    <dd className="mt-2 text-[17px] leading-relaxed text-ink/80">{faq.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {frozen.links.length > 0 && (
              <nav className="mt-10 flex flex-wrap gap-2" aria-label="Related">
                {frozen.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-ink"
                  >
                    {link.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </nav>
            )}
          </article>

          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <DispatchCard />
          </aside>
        </div>
      </Section>

      {/* County directory: next click into the location guide, not a second copy of this service. */}
      <Section tone="soft" eyebrow="Where we serve">
        <SectionHead title="Where this crew runs." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COUNTIES.map((c) => {
            const places = placesByCounty(c.slug);
            return (
              <div key={c.slug} className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">
                  <Link href={`/locations/${c.slug}`} className="hover:text-blue">
                    {c.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {places.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/locations/${p.county}/${p.slug}`}
                        className="inline-block rounded-full border border-line px-2.5 py-1 text-[13px] text-ink/80 hover:border-ink hover:text-ink"
                      >
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Sibling services — controlled cross-silo bridge */}
      <Section eyebrow="Other services">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {otherServices.map((os) => (
            <Link
              key={os.slug}
              href={`/${os.slug}`}
              className="group rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-colors hover:border-ink"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{os.category}</div>
              <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-ink">{os.longName}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{os.promise}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                Read this service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
