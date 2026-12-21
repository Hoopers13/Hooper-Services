import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { DispatchCard } from "@/components/dispatch-card";
import { COUNTIES, getCounty, placesByCounty } from "@/lib/places";
import { countyDossier } from "@/lib/local-facts";
import { LocalDossier } from "@/components/local-dossier";
import { PSEO_SERVICES } from "@/lib/services-pseo";
import { SITE } from "@/lib/site";
import { ArrowRight } from "lucide-react";

type Params = { county: string };

export async function generateStaticParams() {
  return COUNTIES.map((c) => ({ county: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { county } = await params;
  const c = getCounty(county);
  if (!c) return {};
  return {
    title: `${c.name}, FL — Roll-Off Dumpsters, Demolition & Materials`,
    description: `${c.blurb} Same-day delivery goal, flat-rate pricing, family-owned out of Brooksville.`,
    alternates: { canonical: `/locations/${c.slug}` },
  };
}

export default async function CountyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { county } = await params;
  const c = getCounty(county);
  if (!c) notFound();
  const places = placesByCounty(c.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/locations", label: "Locations" },
          { label: c.name },
        ]}
        eyebrow={`${c.state} · County seat: ${c.seat}`}
        title={c.name}
        lead={c.blurb}
        facts={[
          { k: "Communities", v: String(places.length) },
          { k: "County seat", v: c.seat },
          { k: "Dispatch", v: "Brooksville" },
          { k: "Delivery", v: "Same-day goal" },
        ]}
      >
        <Button href="/contact" variant="primary" withArrow>
          Get a quote
        </Button>
        <Button href={SITE.phoneHref} variant="dark" withPhone>
          {SITE.phone}
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-ink [&_p]:text-[17px] [&_p]:text-ink/80">
            <LocalDossier sections={countyDossier(c)} />
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <DispatchCard />
          </aside>
        </div>
      </Section>

      <Section tone="soft" eyebrow="Communities">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground max-w-3xl">
            {places.length} cities & communities in {c.name}.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {places.map((p) => (
            <Link
              key={p.slug}
              href={`/locations/${c.slug}/${p.slug}`}
              className="rounded-lg border border-line bg-white px-3 py-2 text-[15px] text-ink/85 hover:border-ink"
            >
              {p.name}
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Services">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground max-w-3xl">
            Services available across {c.name}.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PSEO_SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={s.pillarHref}
              className="group rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] hover:-translate-y-1 hover:border-ink transition-all duration-300"
            >
              <div className="text-xs uppercase tracking-[0.18em] text-ink-muted font-mono">
                {s.category}
              </div>
              <h3 className="mt-2 text-xl font-semibold text-foreground">
                {s.longName}
              </h3>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
                {s.promise}
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                Learn more <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
