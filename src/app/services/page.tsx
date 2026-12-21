import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { SERVICES } from "@/lib/services";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { asset } from "@/lib/media";

export const metadata: Metadata = {
  title: "Services — Roll-Off Dumpsters, Demolition & Site Work",
  description:
    "Full-service construction support across Central Florida: roll-off dumpsters, demolition, excavation, hauling, fill dirt, crushed concrete and asphalt millings.",
  alternates: { canonical: `${SITE.url}/services` },
};

export default function ServicesPage() {
  return (
    <>
      <Section eyebrow="Services" tone="paper" className="border-b border-line">
        <Reveal>
          <h1 className="h-display text-5xl md:text-7xl text-foreground max-w-4xl">
            One crew. Every phase of the haul.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/75">
            From a single roll-off in your driveway to multi-container commercial
            accounts and full demolition, Hoopers handles the heavy lift end to
            end — owned trucks, owned containers, owned crews.
          </p>
        </Reveal>
      </Section>

      <div className="hairline" />

      {SERVICES.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={`relative py-20 md:py-28 ${i % 2 === 0 ? "bg-background" : "bg-ink-soft"}`}
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8 grid gap-12 lg:grid-cols-2 items-center">
            <Reveal className={i % 2 === 0 ? "" : "lg:order-2"}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
                <Image
                  src={asset(s.image)}
                  alt={s.title}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-blue mb-5">
                <span className="h-px w-8 bg-brand" /> 0{i + 1}
              </div>
              <h2 className="h-display text-3xl md:text-5xl text-foreground">
                {s.title}
              </h2>
              <p className="mt-5 text-foreground/75 max-w-xl leading-relaxed">
                {s.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-foreground/80">
                    <Check className="h-5 w-5 text-blue mt-0.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex gap-3 flex-wrap">
                <Button href={`/contact?service=${s.slug}`} withArrow>
                  Quote this service
                </Button>
                <Button href={SITE.phoneHref} variant="outline" withPhone>
                  {SITE.phone}
                </Button>
              </div>
              <JsonLd
                data={serviceSchema({
                  name: s.title,
                  description: s.description,
                  url: `${SITE.url}/services#${s.slug}`,
                })}
              />
            </Reveal>
          </div>
        </section>
      ))}

      <Section eyebrow="Also on the truck" tone="soft">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Junk Removal",
              d: "Furniture, appliances, yard piles, garage cleanouts — we load it and haul it so you don’t have to.",
            },
            {
              t: "Waste Management",
              d: "Ongoing roll-off swaps and scheduled hauling for jobsites, multifamily and commercial accounts.",
            },
            {
              t: "Recycling",
              d: "Concrete, asphalt and metals are sorted and recycled instead of landfilled — better for the bid, better for the area.",
            },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)]">
                <h3 className="h-display text-2xl text-foreground">{b.t}</h3>
                <p className="mt-3 text-foreground/70 leading-relaxed">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <div className="rounded-3xl border border-line bg-ink-soft p-10 md:p-14 text-center">
          <h2 className="h-display text-3xl md:text-5xl text-foreground">
            Don&apos;t see what you need?
          </h2>
          <p className="mt-4 text-foreground/70 max-w-xl mx-auto">
            We do a lot more than what fits on this page. If it involves trucks,
            steel, dirt or debris — ask us.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button href="/contact" withArrow>Get a quote</Button>
            <Link href="/service-areas" className="self-center text-sm text-blue hover:underline">
              See where we work
            </Link>
          </div>
        </div>
      </Section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Services", url: `${SITE.url}/services` },
        ])}
      />
    </>
  );
}
