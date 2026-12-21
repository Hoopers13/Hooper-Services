import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { COUNTIES, getCounty, placesByCounty } from "@/lib/places";
import { countyDossier } from "@/lib/local-facts";
import { LocalDossier } from "@/components/local-dossier";
import { PSEO_SERVICES } from "@/lib/services-pseo";
import { SITE } from "@/lib/site";
import { ArrowRight, MapPin } from "lucide-react";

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
      <Section tone="paper" className="border-b border-line">
        <Reveal>
          <div className="max-w-3xl">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-foreground/60 hover:text-blue"
            >
              ← All locations
            </Link>
            <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted font-mono">
              <MapPin className="h-3.5 w-3.5" />
              {c.state} · County seat: {c.seat}
            </div>
            <h1 className="mt-3 h-display text-5xl md:text-7xl text-foreground">
              {c.name}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/85 leading-relaxed">
              {c.blurb}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary" withArrow>
                Get a quote
              </Button>
              <Button href={SITE.phoneHref} variant="blue" withPhone>
                {SITE.phone}
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section tone="soft">
        <LocalDossier sections={countyDossier(c)} />
      </Section>

      <Section tone="soft" eyebrow="Communities">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground max-w-3xl">
            {places.length} cities & communities in {c.name}.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-x-4 gap-y-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {places.map((p) => (
            <Link
              key={p.slug}
              href={`/locations/${c.slug}/${p.slug}`}
              className="text-foreground/80 hover:text-blue transition-colors py-1.5 text-[15px]"
            >
              {p.name}
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="dark" eyebrow="Services">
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
