import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { TrustBar } from "@/components/trust-bar";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { asset } from "@/lib/media";
import { CITIES } from "@/lib/cities";
import { DUMPSTERS } from "@/lib/dumpsters";
import { CountUp } from "@/components/count-up";

export const metadata: Metadata = {
  title: "About Hoopers Construction Services — Brooksville, FL",
  description:
    "Hoopers Construction Services is a family-owned Construction, Demolition and Roll-Off company based in Brooksville, Florida.",
  alternates: { canonical: `${SITE.url}/about` },
};

export default function AboutPage() {
  return (
    <>
      <Section eyebrow="About Hoopers" tone="paper" className="border-b border-line">
        <div className="grid gap-12 lg:grid-cols-12 items-end">
          <Reveal className="lg:col-span-7">
            <h1 className="h-display text-5xl md:text-7xl text-foreground max-w-3xl">
              Built locally. Run by people who answer their phones.
            </h1>
            <p className="mt-6 text-lg text-foreground/75 max-w-2xl">
              Hoopers Construction Services, LLC is a professional Construction,
              Demolition and Roll-Off company based in Brooksville, Florida. We
              own our trucks, our containers and our schedule — which is why our
              goal stays the same on every job: same-day delivery.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
              <Image
                src={asset("/images/home-driver-in-blue-mack-truck-side.jpg")}
                alt="Hoopers driver in blue Mack rolloff truck"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <TrustBar />

      <Section tone="dark">
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { n: CITIES.length, suffix: "", l: "Service areas across Central Florida" },
            { n: DUMPSTERS.length, suffix: "", l: "Roll-off sizes in stock (15 / 20 / 30 yd)" },
            { n: 80, suffix: "%", l: "Demolition debris recycled" },
            { n: 0, suffix: "", l: "Goal on every drop: same-day delivery" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.05}>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)] h-full group hover:-translate-y-1 hover:border-ink hover:shadow-[var(--shadow-lift)] transition-all duration-300">
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full conic-ring opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="relative h-display text-5xl text-ink">
                  {s.n === 0 ? (
                    "Same-day"
                  ) : (
                    <CountUp to={s.n} suffix={s.suffix} />
                  )}
                </div>
                <div className="relative mt-2 text-foreground/70">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-12 md:grid-cols-12 items-center">
          <Reveal className="md:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-line">
              <Image
                src={asset("/images/extra-lonestar-trailer-loaded-by-cat-skidsteer.jpg")}
                alt="Cat skid-steer loading trailer"
                fill
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="md:col-span-6" delay={0.1}>
            <h2 className="h-display text-3xl md:text-5xl text-foreground">
              Our promise.
            </h2>
            <p className="mt-5 text-foreground/75 leading-relaxed">
              When you call us, a person picks up. When you book a drop, the
              truck is there. When the box is full, it&apos;s gone the next
              business day. That&apos;s it — that&apos;s the company.
            </p>
            <div className="mt-8 flex gap-3 flex-wrap">
              <Button href="/contact" withArrow>Start a project</Button>
              <Button href={SITE.phoneHref} variant="outline" withPhone>
                {SITE.phone}
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Demolition is in our DNA" tone="dark">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5">
            <h2 className="h-display text-3xl md:text-5xl text-foreground">
              Professional demolition — commercial, residential & selective.
            </h2>
            <p className="mt-5 text-foreground/75 leading-relaxed max-w-md">
              Hoopers is an experienced demolition contractor covering a large
              area to all corners of the State of Florida. From full structures
              to selective interior work, our team handles the tear-out, the
              haul-off and the cleanup — all from one phone call.
            </p>
            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-brand/40 bg-brand/10 px-6 py-5">
              <div className="h-display text-5xl text-ink">80%</div>
              <div className="text-sm text-foreground/80 max-w-[18ch]">
                of demolition debris recycled — because the landfill is the
                last resort.
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-3">
            {[
              {
                t: "Demolition Communication",
                d: "One project manager, one phone number, daily updates. You always know where the job stands.",
              },
              {
                t: "Selective Demolition",
                d: "Strip-outs, interior demo and partial tear-downs handled without touching what stays.",
              },
              {
                t: "Statewide Reach",
                d: "Based in Brooksville, mobilized across Central Florida and beyond when the project calls for it.",
              },
            ].map((b, i) => (
              <Reveal key={b.t} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                  <h3 className="text-foreground font-semibold">{b.t}</h3>
                  <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                    {b.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
