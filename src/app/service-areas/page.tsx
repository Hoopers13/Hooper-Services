import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { CITIES } from "@/lib/cities";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Service Areas — Roll-Off Dumpsters Across Central Florida",
  description:
    "We deliver roll-off dumpsters, demolition and site work to 23 cities across Hernando, Pasco, Citrus, Hillsborough and Pinellas counties.",
  alternates: { canonical: `${SITE.url}/service-areas` },
};

const COUNTIES = ["Hernando", "Pasco", "Citrus", "Hillsborough", "Pinellas"] as const;

export default function ServiceAreasPage() {
  return (
    <>
      <Section eyebrow="Service areas" tone="dark" className="pt-32 md:pt-40">
        <Reveal>
          <h1 className="h-display text-5xl md:text-7xl text-foreground max-w-4xl">
            We deliver across the Nature Coast and Tampa Bay.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/75">
            From Crystal River south to St. Pete and east to Zephyrhills, our
            Brooksville-based fleet serves 23 cities in 5 counties.
          </p>
        </Reveal>
      </Section>

      <Section tone="soft" className="pt-0">
        {COUNTIES.map((county) => {
          const cities = CITIES.filter((c) => c.county === county);
          if (cities.length === 0) return null;
          return (
            <div key={county} className="mb-14 last:mb-0">
              <Reveal>
                <h2 className="h-display text-2xl md:text-3xl text-foreground">
                  {county} County
                </h2>
                <div className="hairline mt-4" />
              </Reveal>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cities.map((c, i) => (
                  <Reveal key={c.slug} delay={i * 0.03}>
                    <Link
                      href={`/service-areas/${c.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-background/40 px-5 py-4 hover:border-brand/60 hover:bg-ink-soft transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-brand" />
                        <span className="text-foreground font-medium group-hover:text-brand transition-colors">
                          {c.name}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-foreground/40 group-hover:text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </Section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Service Areas", url: `${SITE.url}/service-areas` },
        ])}
      />
    </>
  );
}
