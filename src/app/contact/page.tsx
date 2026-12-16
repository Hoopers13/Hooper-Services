import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";
import { QuoteForm } from "@/components/quote-form";
import { SITE } from "@/lib/site";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact — Get a Free Dumpster or Demolition Quote",
  description:
    "Get a flat-rate quote in minutes. Call (352) 238-3147 or fill the form — we serve Brooksville, Spring Hill, Tampa Bay and the Nature Coast.",
  alternates: { canonical: `${SITE.url}/contact` },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; size?: string; city?: string }>;
}) {
  const sp = await searchParams;
  return (
    <>
      <Section eyebrow="Get a quote" tone="dark" className="pt-32 md:pt-40">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <h1 className="h-display text-5xl md:text-6xl text-foreground">
              Tell us what you&apos;re tackling.
            </h1>
            <p className="mt-5 text-foreground/75 max-w-md">
              Flat-rate quotes in minutes. Drops scheduled same- or
              next-business-day across Central Florida.
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 border border-brand/30 shrink-0">
                  <Phone className="h-5 w-5 text-brand" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-foreground/50">Call or text</p>
                  <a href={SITE.phoneHref} className="text-xl font-semibold text-foreground hover:text-brand">
                    {SITE.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 border border-brand/30 shrink-0">
                  <Mail className="h-5 w-5 text-brand" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-foreground/50">Email</p>
                  <a href={`mailto:${SITE.email}`} className="text-lg text-foreground hover:text-brand [overflow-wrap:anywhere]">
                    {SITE.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 border border-brand/30 shrink-0">
                  <MapPin className="h-5 w-5 text-brand" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-foreground/50">Yard / HQ</p>
                  <p className="text-foreground">
                    {SITE.address.street}
                    <br />
                    {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 border border-brand/30 shrink-0">
                  <Clock className="h-5 w-5 text-brand" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-foreground/50">Hours</p>
                  <p className="text-foreground">
                    By appointment — call ahead
                    <br />
                    <a href={SITE.phoneHref} className="text-brand hover:underline">
                      {SITE.phone}
                    </a>
                  </p>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-7" delay={0.1}>
            <QuoteForm
              defaultCity={sp.city}
              defaultService={sp.service}
              defaultSize={sp.size}
            />
          </Reveal>
        </div>
      </Section>

      <section aria-label="Map" className="relative h-[420px] w-full overflow-hidden border-t border-line">
        <iframe
          title="Hoopers Construction Services on Google Maps"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`
          )}&output=embed`}
          className="h-full w-full grayscale-[40%] contrast-110"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Contact", url: `${SITE.url}/contact` },
        ])}
      />
    </>
  );
}
