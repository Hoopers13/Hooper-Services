import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";
import { COUNTIES, PUBLISHED_PLACES, placesByCounty } from "@/lib/places";
import { CITIES } from "@/lib/cities";
import { PSEO_SERVICES } from "@/lib/services-pseo";
import { MapPin, ArrowRight } from "lucide-react";

const SITE_PAGES = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/dumpsters", label: "Dumpsters" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/locations", label: "Locations Hub" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const metadata: Metadata = {
  title: "Service Area Locations — Every City & Community We Serve in Florida",
  description: `Hoopers Construction Services delivers roll-off dumpsters, demolition, and base materials to ${PUBLISHED_PLACES.length}+ cities and communities across 9 Central Florida counties. Find your town.`,
  alternates: { canonical: "/locations" },
};

export default function LocationsHubPage() {
  return (
    <>
      <Section tone="dark" className="pt-32 md:pt-40">
        <Reveal>
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-brand">
              <span className="h-px w-8 bg-brand" /> Locations
            </div>
            <h1 className="h-display text-5xl md:text-7xl text-foreground">
              Every city & community we serve.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-2xl leading-relaxed">
              {PUBLISHED_PLACES.length} cities, towns, and unincorporated
              communities across {COUNTIES.length} Central Florida counties.
              Find your town, then explore the services available across our area.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section tone="soft" className="pt-10 md:pt-12">
        <div className="grid gap-12">
          {COUNTIES.map((county) => {
            const places = placesByCounty(county.slug);
            if (places.length === 0) return null;
            return (
              <Reveal key={county.slug}>
                <div
                  id={county.slug}
                  className="rounded-2xl border border-line bg-ink-elevated p-7 md:p-10"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-blue-300 font-mono">
                        <MapPin className="h-3.5 w-3.5" />
                        {county.state} · County seat: {county.seat}
                      </div>
                      <h2 className="mt-2 h-display text-3xl md:text-4xl text-foreground">
                        <Link
                          href={`/locations/${county.slug}`}
                          className="hover:text-brand transition-colors"
                        >
                          {county.name}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm text-foreground/70 max-w-2xl leading-relaxed">
                        {county.blurb}
                      </p>
                    </div>
                    <Link
                      href={`/locations/${county.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                    >
                      {county.name} hub <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="mt-6 grid gap-x-4 gap-y-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {places.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/locations/${county.slug}/${p.slug}`}
                        className="text-sm text-foreground/80 hover:text-brand transition-colors py-1"
                      >
                        {p.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Container className="mt-16 text-center">
          <p className="text-sm text-foreground/60">
            Don&apos;t see your town?{" "}
            <Link href="/contact" className="text-brand hover:underline font-semibold">
              Get in touch
            </Link>
            {" "}— we run statewide for demolition and most of Central Florida for roll-offs.
          </p>
        </Container>
      </Section>

      {/* City landing pages (curated /service-areas/[city]) */}
      <Section tone="dark" eyebrow="Local service areas">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground">
            City service guides
          </h2>
          <p className="mt-4 max-w-2xl text-foreground/70">
            Service guides for our most-requested cities — with local
            neighborhoods, ZIP codes, and dispatch notes.
          </p>
          <div className="mt-8 grid gap-x-4 gap-y-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {CITIES.map((c) => (
              <Link
                key={c.slug}
                href={`/service-areas/${c.slug}`}
                className="text-sm text-foreground/80 hover:text-brand transition-colors py-1"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Programmatic /[service]/[place] pages */}
      <Section tone="soft" eyebrow="Services">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground">
            Explore our services.
          </h2>
          <p className="mt-4 max-w-2xl text-foreground/70">
            Browse {PSEO_SERVICES.length} service guides, then request a quote
            for your project location.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PSEO_SERVICES.map((s) => (
            <Reveal key={s.slug}>
              <div className="rounded-2xl border border-line bg-ink-elevated p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="h-display text-xl md:text-2xl text-foreground">
                    {s.longName}
                  </h3>
                  <Link
                    href={s.pillarHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Service overview <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Site pages */}
      <Section tone="dark" eyebrow="Site pages">
        <Reveal>
          <h2 className="h-display text-3xl md:text-5xl text-foreground">
            Main site
          </h2>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {SITE_PAGES.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="text-sm text-foreground/80 hover:text-brand transition-colors py-1"
              >
                {p.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </Section>
    </>
  );
}
