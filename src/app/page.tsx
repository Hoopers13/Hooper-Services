import Image from "next/image";
import Link from "next/link";
import { VideoHero } from "@/components/video-hero";
import { Section } from "@/components/ui/section";
import { ServicesGrid } from "@/components/services-grid";
import { DumpstersGrid } from "@/components/dumpsters-grid";
import { ProcessSteps } from "@/components/process-steps";
import { TrustBar } from "@/components/trust-bar";
import { ServiceAreaMarquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Faq } from "@/components/faq";
import { QuickFacts } from "@/components/quick-facts";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { CITIES } from "@/lib/cities";
import { asset } from "@/lib/media";
import { SITE } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

const HOME_FAQS = [
  {
    q: "How fast can you drop a dumpster?",
    a: "Most orders are scheduled for same- or next-business-day delivery across Hernando, Pasco, Citrus, Hillsborough and Pinellas counties. Call before 11am for the best chance of same-day service.",
  },
  {
    q: "What size dumpster do I need?",
    a: "Full-house cleanouts, remodels and most roof tear-offs fit our 20-yard. New construction, additions and large commercial debris call for a 30-yard. Not sure? Tell us what you're tackling and we'll size it right.",
  },
  {
    q: "Do you offer flat-rate pricing?",
    a: "Yes — every quote is a flat rate that includes delivery, pickup, a set rental window and an included tonnage allowance. No mystery fees, no per-pound surprises.",
  },
  {
    q: "Can the dumpster sit on my driveway?",
    a: "Absolutely. We use driveway-safe placement with boards under the rails on request. Our drivers are pros at tight residential drops.",
  },
  {
    q: "Do you handle full demolition projects?",
    a: "Yes. From garage and pool-deck tear-downs to full single-family demolition and selective commercial strip-outs, we run the excavators, skid-steers and haul-off in-house.",
  },
];

export default function HomePage() {
  return (
    <>
      <VideoHero
        eyebrow="Brooksville · Spring Hill · Tampa Bay"
        title="Heavy work, done light."
        highlight={[2, 4]}
        red={[0, 2]}
        subtitle="Roll-off dumpsters, demolition and site work delivered by a family-owned crew that actually shows up. Same-day drops, flat-rate pricing, no runaround."
        primaryCta={{ href: "/book", label: "Book a dumpster" }}
        secondaryCta={{ href: "/services", label: "See what we do" }}
        proof={{
          eyebrow: "Flat-rate roll-off",
          value: "$600",
          note: "20-yard delivered, picked up, and dumped. 3.5 tons included, 14-day rental for homeowners.",
        }}
      />

      <TrustBar />

      {/* Services */}
      <Section eyebrow="What we do" id="services">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="h-display text-4xl md:text-6xl max-w-3xl text-foreground">
              From dumpsters to demolition, one crew handles it all.
            </h2>
            <Link
              href="/services"
              className="self-start inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
            >
              All services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-12">
          <ServicesGrid />
        </div>
      </Section>

      {/* Split feature: trucks + video #2 */}
      <section className="relative overflow-hidden bg-ink-soft">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid gap-10 lg:grid-cols-2 items-center">
          <Reveal>
            <div>
              <div className="mb-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-brand">
                <span className="h-px w-8 bg-brand" /> Our fleet
              </div>
              <h2 className="h-display text-4xl md:text-5xl text-foreground">
                Branded trucks, clean drops, real drivers.
              </h2>
              <p className="mt-5 text-foreground/75 max-w-xl leading-relaxed">
                We run a full fleet of Mack roll-off and tri-axle dump trucks
                with crews based in Brooksville. No subcontractors — when you
                book with Hoopers, the dispatcher who answers is the one
                routing your driver.
              </p>
              <ul className="mt-6 space-y-3 text-foreground/80">
                <li>· Mack tri-axle dump &amp; roll-off trucks</li>
                <li>· John Deere excavators &amp; Cat skid-steers</li>
                <li>· Branded 20 &amp; 30-yard roll-off containers</li>
              </ul>
              <div className="mt-8">
                <Button href="/about" variant="outline" withArrow>
                  Meet the crew
                </Button>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden border border-line-strong">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={asset("/images/home-mack-dump-trucks-pair.jpg")}
              >
                <source src={asset("/videos/hero-dumpster-pallets.mp4")} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-brand">Live yard</p>
                  <p className="mt-1 text-white text-lg font-semibold">
                    Hoopers HQ · Brooksville, FL
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dumpsters */}
      <Section eyebrow="Roll-off sizes" id="dumpsters" tone="dark">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="h-display text-4xl md:text-6xl max-w-3xl text-foreground">
              Three options. Right-sized for every job.
            </h2>
            <Link
              href="/dumpsters"
              className="self-start inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
            >
              Dumpster guide <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-12">
          <DumpstersGrid />
        </div>
      </Section>

      {/* Process */}
      <Section eyebrow="How it works" tone="soft">
        <Reveal>
          <h2 className="h-display text-4xl md:text-6xl max-w-3xl text-foreground">
            From phone call to haul-away in three steps.
          </h2>
        </Reveal>
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </Section>

      {/* Areas marquee */}
      <ServiceAreaMarquee />

      {/* Raw materials callout */}
      <Section eyebrow="We sell raw materials" tone="soft">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7">
            <h2 className="h-display text-4xl md:text-6xl text-foreground">
              Fill dirt. Paver base. Limestone base. Asphalt millings.
            </h2>
            <p className="mt-5 max-w-xl text-foreground/75">
              Truckload delivery of the base aggregates Central Florida
              builders, ranchers and pool contractors call us for first. Call
              us for pricing —{" "}
              <a href={SITE.phoneHref} className="text-brand font-semibold hover:underline">
                {SITE.phone}
              </a>
              .
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: "Fill Dirt", img: "/images/home-dump-truck-unloading-fill-dirt.jpg" },
                { k: "Paver Base", img: "/images/home-texture-crushed-concrete.jpeg" },
                { k: "Limestone Base", img: "/images/home-texture-crushed-concrete.jpeg" },
                { k: "Asphalt Millings", img: "/images/home-texture-crushed-asphalt-millings.jpg" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="relative aspect-square overflow-hidden rounded-xl border border-line group"
                >
                  <Image
                    src={asset(m.img)}
                    alt={m.k}
                    fill
                    sizes="(min-width:1024px) 14vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white text-xs uppercase tracking-[0.15em] font-semibold">
                    {m.k}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line-strong">
              <Image
                src={asset("/images/home-dump-truck-unloading-fill-dirt.jpg")}
                alt="Hoopers dump truck unloading fill dirt"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs uppercase tracking-[0.18em] text-brand">Truckload delivery</p>
                <p className="mt-1 text-lg">By the load, anywhere we drop a dumpster.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section eyebrow="FAQ" tone="soft">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="h-display text-3xl md:text-5xl text-foreground">
              Quick answers, straight up.
            </h2>
            <p className="mt-4 text-foreground/70">
              Don&apos;t see your question? Call us at{" "}
              <a href="tel:+13522383147" className="text-brand font-semibold">
                (352) 238-3147
              </a>
              .
            </p>
          </div>
          <div className="md:col-span-8">
            <Faq items={HOME_FAQS} />
            <QuickFacts />
          </div>
        </div>
      </Section>

      {/* CTA band */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-brand" />
        <div className="absolute inset-0 -z-10 grain opacity-20" aria-hidden />
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h2 className="h-display text-4xl md:text-6xl text-ink max-w-xl">
              Ready to get the box on the ground?
            </h2>
            <p className="mt-5 text-ink/80 text-lg max-w-xl">
              Tell us your zip and what you&apos;re tackling. We&apos;ll quote
              flat-rate in minutes and schedule a drop.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button href="/contact" variant="secondary" size="lg" withArrow>
              Request a quote
            </Button>
            <Button
              href="tel:+13522383147"
              className="bg-ink text-brand hover:bg-ink-soft"
              size="lg"
              withPhone
            >
              (352) 238-3147
            </Button>
          </div>
        </div>
      </section>

      <JsonLd data={faqSchema(HOME_FAQS)} />
    </>
  );
}
