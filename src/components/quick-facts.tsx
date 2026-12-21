import { SITE } from "@/lib/site";

/**
 * QuickFacts — semantic <dl> definition list that AI Overviews,
 * featured snippets, and voice assistants extract verbatim. Wrap in
 * `data-speakable` so the FAQPage Speakable schema can target it.
 *
 * Pass `place` to swap the locality + ZIP into the local intent answer.
 */
export type QuickFactsProps = {
  place?: { name: string; zip?: string[]; county?: string };
  serviceLabel?: string;
};

export function QuickFacts({ place, serviceLabel }: QuickFactsProps) {
  const locality = place?.name ?? SITE.address.city;
  const heading = serviceLabel
    ? `${serviceLabel} in ${locality}, FL — quick facts`
    : `${SITE.name} — quick facts`;

  return (
    <section
      aria-labelledby="quick-facts-heading"
      data-speakable
      className="speakable my-12 rounded-xl border border-line border-l-4 border-l-brand bg-white p-6 md:p-8 text-foreground shadow-[var(--shadow-card)]"
    >
      <h2
        id="quick-facts-heading"
        className="mb-6 h-display text-xl md:text-2xl text-foreground"
      >
        {heading}
      </h2>
      <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-[max-content_1fr]">
        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Business</dt>
        <dd className="text-foreground/90">{SITE.legalName}</dd>

        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Phone</dt>
        <dd className="text-foreground/90">
          <a href={SITE.phoneHref} className="font-semibold text-blue hover:underline">
            {SITE.phone}
          </a>
        </dd>

        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Email</dt>
        <dd className="text-foreground/90">
          <a href={`mailto:${SITE.email}`} className="text-blue hover:underline break-all">
            {SITE.email}
          </a>
        </dd>

        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Address</dt>
        <dd className="text-foreground/90">
          {SITE.address.street}, {SITE.address.city}, {SITE.address.region}{" "}
          {SITE.address.postalCode}
        </dd>

        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Hours</dt>
        <dd className="text-foreground/90">Mon–Fri 7:00a–5:00p · Sat 8:00a–2:00p · Sun closed</dd>

        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Service area</dt>
        <dd className="text-foreground/90">
          {place
            ? `${place.name}${place.zip?.[0] ? ` (${place.zip[0]})` : ""}${place.county ? `, ${place.county}` : ""}, FL and surrounding Central Florida`
            : "Hernando, Pasco, Citrus, Sumter, Marion, Hillsborough, Pinellas, Polk & Lake counties — Central Florida"}
        </dd>

        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Services</dt>
        <dd className="text-foreground/90">
          Roll-off dumpsters (20/30 yd C&amp;D, 20 yd heavy-duty concrete),
          demolition (residential, commercial, pool), land clearing, junk
          removal, fill dirt, #57 stone, crushed concrete.
        </dd>

        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Pricing</dt>
        <dd className="text-foreground/90">Flat-rate dumpsters from $512 · 5% gas surcharge on all dumpster rentals.</dd>

        <dt className="font-medium uppercase tracking-[0.12em] text-[11px] text-foreground/55">Licensed &amp; insured</dt>
        <dd className="text-foreground/90">Yes — licensed and insured for Florida demolition, hauling &amp; roll-off.</dd>
      </dl>
    </section>
  );
}
