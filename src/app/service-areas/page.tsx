import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/page-hero";
import { CityFinder } from "@/components/city-finder";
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
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Service Areas" }]}
        eyebrow="Service areas"
        title="We deliver across the Nature Coast and Tampa Bay."
        lead="From Crystal River south to St. Pete and east to Zephyrhills, our Brooksville-based fleet serves 23 cities in 5 counties."
        facts={[
          { k: "Cities", v: "23" },
          { k: "Counties", v: "5" },
          { k: "Communities", v: "100+" },
          { k: "Home yard", v: "Brooksville" },
        ]}
      />

      <Section>
        <CityFinder cities={CITIES.map((c) => ({ slug: c.slug, name: c.name, county: c.county, zip: c.zip }))} />
      </Section>

      <Section tone="soft" eyebrow="Browse by county">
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
                      className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-4 hover:border-ink hover:bg-ink-soft transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-blue" />
                        <span className="text-foreground font-medium group-hover:text-blue transition-colors">
                          {c.name}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-foreground/40 group-hover:text-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
