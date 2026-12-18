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
import { Faq } from "@/components/faq";
import { QuickFacts } from "@/components/quick-facts";
import { WorkGallery } from "@/components/work-gallery";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { asset } from "@/lib/media";
import { SITE } from "@/lib/site";
import { ArrowUpRight, Phone } from "lucide-react";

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
        title="Heavy work, done right."
        highlight={[2, 4]}
        subtitle="Roll-off dumpsters, demolition and site work delivered by a family-owned crew that actually shows up. Same-day drops, flat-rate pricing, no runaround."
        primaryCta={{ href: "/book", label: "Book a dumpster" }}
        secondaryCta={{ href: "/services", label: "See what we do" }}
        proof={{
          eyebrow: "Flat-rate roll-off",
          value: "$512",
          note: "20-yard delivered, picked up, and dumped. 3.5 tons included, 14-day rental for homeowners.",
        }}
      />

      <TrustBar />

      {/* Services */}
      <Section eyebrow="What we do" id="services">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="h-display text-4xl md:text-6xl text-white md:col-span-7">
              From dumpsters to demolition, one crew handles it all.
            </h2>
            <div className="md:col-span-5 md:pl-8">
              <p className="text-foreground/70 leading-relaxed">
                Roll-offs, tear-downs, land clearing and material delivery,
                run in-house by the same Brooksville team from first call to
                final haul.
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline underline-offset-4"
              >
                All services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
        <div className="mt-12">
          <ServicesGrid />
        </div>
      </Section>

      {/* Fleet — light band for rhythm */}
      <section className="relative overflow-hidden bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <div>
              <div className="label-tick mb-6 text-ink/70">Our fleet</div>
              <h2 className="h-display text-4xl md:text-6xl text-ink">
                Branded trucks, clean drops, real drivers.
              </h2>
              <p className="mt-6 text-ink/70 max-w-xl text-lg leading-relaxed">
                We run a full fleet of Mack roll-off and tri-axle dump trucks
                with crews based in Brooksville. No subcontractors — when you
                book with Hoopers, the dispatcher who answers is the one
                routing your driver.
              </p>
              <ul className="mt-8 grid gap-px overflow-hidden rounded-xl border border-paper-line bg-paper-line sm:grid-cols-3">
                {[
                  { k: "Mack", v: "Tri-axle dump & roll-off trucks" },
                  { k: "Deere · Cat", v: "Excavators & skid-steers" },
                  { k: "20 & 30 yd", v: "Branded roll-off containers" },
                ].map((f) => (
                  <li key={f.k} className="bg-paper p-5">
                    <p className="font-display text-xl font-extrabold tracking-tight text-ink">{f.k}</p>
                    <p className="mt-1 text-sm text-ink/65">{f.v}</p>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-ink px-6 text-[15px] font-semibold text-white hover:bg-ink-elevated"
              >
                Meet the crew <ArrowUpRight className="h-4 w-4 text-brand" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-xl bg-ink">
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
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-4 p-6">
                <div>
                  <p className="label-tick text-white/70">Home yard</p>
                  <p className="mt-1 text-white text-lg font-semibold">
                    Hoopers HQ · Brooksville, FL
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Recent work */}
      <Section eyebrow="On the job" id="our-work">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="h-display text-4xl md:text-6xl text-white md:col-span-7">
              Real jobs. Real crews. Our trucks.
            </h2>
            <p className="md:col-span-5 md:pl-8 text-foreground/70 leading-relaxed">
              Every photo here is a Hoopers truck, a Hoopers can, or a Hoopers
              operator on a Central Florida jobsite.
            </p>
          </div>
        </Reveal>
        <div className="mt-12">
          <WorkGallery />
        </div>
      </Section>

      {/* Dumpsters */}
      <Section eyebrow="Roll-off sizes" id="dumpsters" tone="dark">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="h-display text-4xl md:text-6xl text-white md:col-span-7">
              Three sizes. Right-sized for every job.
            </h2>
            <div className="md:col-span-5 md:pl-8">
              <p className="text-foreground/70 leading-relaxed">
                Flat rates include delivery, pickup and a set tonnage allowance.
                Not sure which one? Tell us the job and we&apos;ll size it.
              </p>
              <Link
                href="/dumpsters"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline underline-offset-4"
              >
                Dumpster guide <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
        <div className="mt-12">
          <DumpstersGrid />
        </div>
      </Section>

      {/* Process */}
      <Section eyebrow="How it works" tone="soft">
        <Reveal>
          <h2 className="h-display text-4xl md:text-6xl max-w-3xl text-white">
            From phone call to haul-away in three steps.
          </h2>
        </Reveal>
        <div className="mt-14">
          <ProcessSteps />
        </div>
      </Section>

      {/* Areas marquee */}
      <ServiceAreaMarquee />

      {/* Raw materials — light band */}
      <Section eyebrow="We sell raw materials" tone="paper">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7">
            <h2 className="h-display text-4xl md:text-6xl text-ink">
              Fill dirt. Paver base. Limestone base. Asphalt millings.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-ink/70 leading-relaxed">
              Truckload delivery of the base aggregates Central Florida
              builders, ranchers and pool contractors call us for first. Call
              us for pricing —{" "}
              <a href={SITE.phoneHref} className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-ink/80">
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
                  className="relative aspect-square overflow-hidden rounded-lg group"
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <Image
                src={asset("/images/home-dump-truck-unloading-fill-dirt.jpg")}
                alt="Hoopers dump truck unloading fill dirt"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="label-tick text-white/75">Truckload delivery</p>
                <p className="mt-1 text-lg">By the load, anywhere we drop a dumpster.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section eyebrow="FAQ">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="h-display text-3xl md:text-5xl text-white">
              Quick answers, straight up.
            </h2>
            <p className="mt-4 text-foreground/70">
              Don&apos;t see your question? Call us at{" "}
              <a href={SITE.phoneHref} className="text-brand font-semibold">
                {SITE.phone}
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
      <section className="relative overflow-hidden bg-brand">
        <div className="h-2 hazard" aria-hidden />
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-24 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h2 className="h-display text-4xl md:text-6xl text-ink max-w-xl">
              Ready to get the box on the ground?
            </h2>
            <p className="mt-5 text-ink/75 text-lg max-w-xl">
              Tell us your zip and what you&apos;re tackling. We&apos;ll quote
              flat-rate in minutes and schedule a drop.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex h-14 items-center gap-2 rounded-lg bg-ink px-7 text-base font-semibold text-white hover:bg-ink-elevated"
            >
              Request a quote <ArrowUpRight className="h-4 w-4 text-brand" />
            </Link>
            <a
              href={SITE.phoneHref}
              className="inline-flex h-14 items-center gap-2 rounded-lg border-2 border-ink px-7 text-base font-semibold text-ink hover:bg-ink hover:text-brand"
            >
              <Phone className="h-4 w-4" /> {SITE.phone}
            </a>
          </div>
        </div>
      </section>

      <JsonLd data={faqSchema(HOME_FAQS)} />
    </>
  );
}
