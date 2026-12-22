import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { DUMPSTERS, PRICING_TERMS } from "@/lib/dumpsters";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dumpster sizes, prices, and what fits — Hoopers guide",
  description: `Published Central Florida roll-off rates: 20-yard from $512, 30-yard from $617, ${PRICING_TERMS.overagePerTon}/ton overage. Sizing notes from the Brooksville yard.`,
  alternates: { canonical: `${SITE.url}/blog` },
};

const faqs = [
  {
    q: "How much is a roll-off dumpster from Hoopers?",
    a: "The published flat rates are $512 for a 20-yard with 2 tons included and $617 for a 30-yard with 3 tons included. The heavy-duty concrete can is $600, with no dump fee and no weight limit. Extra days are $15. Extra weight is $75 per ton. A 5% gas surcharge applies to all dumpster rentals.",
  },
  {
    q: "How long can the dumpster stay?",
    a: "The published rental window is 14 days for residential drops and 30 days for commercial, on the 20-yard, 30-yard, and heavy-duty concrete can.",
  },
  {
    q: "Which size should I order?",
    a: "The 20-yard is the usual remodel and mid-size cleanout. The 30-yard is for new construction, whole-home debris, and estate cleanouts. Dense concrete, block, and foundation waste go in the heavy-duty 20-yard, not a standard can.",
  },
];

export default function BlogPage() {
  return (
    <>
      <Section eyebrow="Guide" tone="paper" className="border-b border-line">
        <div className="max-w-3xl">
          <h1 className="h-display text-5xl md:text-7xl text-foreground">
            Dumpster sizes and the prices we actually publish.
          </h1>
          <p className="mt-4 text-sm text-foreground/60">Updated {SITE.address.city} rate card. The yard is {SITE.address.street}.</p>
          <article className="mt-8 space-y-4 text-foreground/80 leading-relaxed">
            <h2 className="text-2xl font-semibold text-foreground">How a bill is built</h2>
            <p>
              The published card is $512 for a 20-yard with 2 tons and 14 days, or $617 for a 30-yard with 3 tons and 14 days. A day past that window is ${PRICING_TERMS.overagePerDay}. A ton past the allowance is ${PRICING_TERMS.overagePerTon}. Every dumpster rental carries a 5% gas surcharge. There is no environmental line on that card. The heavy-duty concrete can is $600, with no dump fee and no weight limit.
            </p>
            <p>
              Example: a 20-yard that scales at 2.7 tons is 0.7 tons over 2. At $75 a ton that is $52.50 on top of the $512. A 30-yard that scales at 4.5 tons is 1.5 tons over 3, which is $112.50 on top of the $617. A can that stays 21 days is 7 extra days, $105, on whichever size you rented. Mixed remodel debris usually stays inside the allowance. Dirt, tile, and block usually do not.
            </p>
            <p>
              We do not publish a 10-yard can. A small pile still uses the 20-yard at $512. Two 20-yard drops are $1,024 before any overage. One 30-yard is $617. If the pile is nine or ten pickup loads, start with the larger can. The 20-yard is still the right call for a full-house cleanout, a larger remodel, a mid-size roof, and light demo when the volume fits six or seven pickup loads and the driveway can hold a 16-foot box.
            </p>
            <p>
              You load a rental. If the crew has to load it, that is junk removal, and it is not priced off this card. If the structure is coming down, that is demolition, and haul-off is part of that crew. Call {SITE.phone}. Trucks leave {SITE.address.street}, {SITE.address.city}. Read the{" "}
              <Link className="text-blue font-semibold hover:underline" href="/dumpster-rental">dumpster rental</Link>
              {" "}page for the drop, the{" "}
              <Link className="text-blue font-semibold hover:underline" href="/20-yard-dumpster">20-yard</Link>
              {" "}page for the smaller box, and the{" "}
              <Link className="text-blue font-semibold hover:underline" href="/30-yard-dumpster">30-yard</Link>
              {" "}page for the longer one.
            </p>
          </article>
        </div>
      </Section>

      <Section tone="soft">
        <div className="max-w-3xl space-y-10">
          {DUMPSTERS.map((d) => (
            <article key={d.slug}>
              <h2 className="text-2xl font-semibold text-foreground">{d.name}</h2>
              <p className="mt-3 text-foreground/80 leading-relaxed">
                The box is {d.dims.length} long, {d.dims.width} wide, and {d.dims.height} high.
                That is {d.pickupTruckEquiv}.{" "}
                {d.tonsIncluded !== null
                  ? `Included weight is ${d.tonsIncluded} tons.`
                  : "There is no dump fee and no weight limit on this can."}
                The rental window is {d.residentialDays} days residential and {d.commercialDays} days
                commercial.
                {d.priceFrom
                  ? ` The published flat rate is $${d.priceFrom}.`
                  : " This can is priced by the load — call for the number."}
              </p>
              <p className="mt-3 text-foreground/80 leading-relaxed">
                It is the right can for {d.bestFor.join(", ").toLowerCase()}. {d.examples.join(". ")}.
              </p>
            </article>
          ))}

          <article>
            <h2 className="text-2xl font-semibold text-foreground">What the flat rate does not include</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              Past the rental window the charge is ${PRICING_TERMS.overagePerDay} per day.
              Weight over the included tons is ${PRICING_TERMS.overagePerTon} per ton.
              Those two numbers are the same on every size we publish. A street the truck
              cannot reach, a permit the city requires, or a load of tires, paint, or
              batteries is not covered by the flat rate — say so when you book so the
              can is the right one.
            </p>
          </article>

          <article>
            <h2 className="text-2xl font-semibold text-foreground">How to pick before you call</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              Count the debris in pickup-truck loads. Around six loads is the 20-yard.
              Around nine or ten, or anything with roofing plus household junk, is the
              30-yard. If the pile is mostly concrete, block, or brick, ask for the
              heavy-duty 20-yard even if the pile looks small — dense material hits the
              tonnage limit before it hits the rim. Have the street address ready. The
              truck leaves Brooksville, and the drop window is set from that drive.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/dumpsters" withArrow>See the cans</Button>
              <Button href="/contact" variant="outline" withArrow>Request a quote</Button>
            </div>
          </article>
        </div>
      </Section>

      <Section eyebrow="FAQ">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground">Price questions</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold text-foreground">{f.q}</dt>
                <dd className="mt-2 text-foreground/75 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
