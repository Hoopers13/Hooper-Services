import { getCity } from "./cities";
import type { County, Place } from "./places";
import {
  directionFromHQ,
  distanceFromHQ,
  getCounty,
  milesBetween,
  nearbyPlaces,
  placeTypeLabel,
  placesByCounty,
} from "./places";
import { SITE } from "./site";
import type { PseoService } from "./services-pseo";
import { DUMPSTERS, PRICING_TERMS } from "./dumpsters";

export type DossierSection = { heading: string; paragraphs: string[] };
export type DossierFaq = { q: string; a: string };

const twenty = DUMPSTERS.find((d) => d.slug === "20-yard");
const thirty = DUMPSTERS.find((d) => d.slug === "30-yard");

function publishedRates(): string {
  if (!twenty || !thirty) return "";
  return `Published roll-off rates are $${twenty.priceFrom} for the ${twenty.size}-yard (${twenty.tonsIncluded} tons, ${twenty.dims.length} × ${twenty.dims.width} × ${twenty.dims.height}, ${twenty.pickupTruckEquiv}) and $${thirty.priceFrom} for the ${thirty.size}-yard (${thirty.tonsIncluded} tons, ${thirty.dims.length} × ${thirty.dims.width} × ${thirty.dims.height}). The rental window is ${PRICING_TERMS.residentialDays} days for residential rentals and ${PRICING_TERMS.commercialDays} days on commercial terms. After that it is $${PRICING_TERMS.overagePerDay} per extra day and $${PRICING_TERMS.overagePerTon} per ton over the allowance. ${PRICING_TERMS.concreteNote} ${PRICING_TERMS.contractorNote}`;
}

/**
 * Place copy built only from coordinates, county blurbs, curated city
 * neighborhoods, and published prices. No invented census or permit stats.
 */
export function placeDossier(place: Place, service?: PseoService) {
  const county = getCounty(place.county);
  const city = getCity(place.slug) ?? (place.legacySlug ? getCity(place.legacySlug) : undefined);
  const miles = Math.round(distanceFromHQ(place));
  const direction = directionFromHQ(place);
  const kind = placeTypeLabel(place);
  const neighbors = nearbyPlaces(place, 5).map((n) => ({
    name: n.name,
    slug: n.slug,
    miles: Math.max(1, Math.round(milesBetween(place, n))),
  }));
  const countyRanked = placesByCounty(place.county)
    .map((p) => ({ name: p.name, slug: p.slug, miles: Math.round(distanceFromHQ(p)) }))
    .sort((a, b) => a.miles - b.miles);
  const rank = countyRanked.findIndex((p) => p.slug === place.slug) + 1;
  const zips = [...new Set([...(place.zip ?? []), ...(city?.zip ?? [])])];
  const subject = service?.longName ?? "Roll-off, demolition, and hauling";

  const lead =
    `${subject} in ${place.name} is scheduled from Hoopers' yard at ${SITE.address.street}, ${SITE.address.city}. ` +
    `${place.name} is in ${county?.name ?? "Central Florida"}, about ${miles} miles ${direction} of the yard.`;

  const neighborLine = neighbors.length
    ? `From ${place.name}, nearby communities we serve include ${neighbors
        .map((n) => `${n.name} (${n.miles} miles)`)
        .join(", ")}.`
    : "";

  const zipLine = zips.length
    ? `Quote the job with a street address in ${zips.length === 1 ? "ZIP" : "ZIPs"} ${zips.join(", ")}. There is no second office in ${place.name} — dispatch, trucks, and the scale all sit on Cortez Boulevard.`
    : `Quote the job with the street address in ${place.name}. There is no second office there — dispatch and the trucks sit on Cortez Boulevard in Brooksville.`;

  const sections: DossierSection[] = [
    {
      heading: `The haul into ${place.name}`,
      paragraphs: [
        lead,
        `${county?.name ?? "This county"}'s seat is ${county?.seat ?? "Brooksville"}. ${county?.blurb ?? ""}`.trim(),
        place.blurb ? place.blurb : `${place.name} is covered on the same Brooksville dispatch board as the rest of ${county?.name ?? "the service area"}. Crews do not stage a truck in town overnight.`,
        zipLine,
      ],
    },
    {
      heading: `Communities next to ${place.name}`,
      paragraphs: [
        neighborLine,
        county && rank > 0
          ? `Other communities we serve in ${county.name}, with distances from our Brooksville yard: ${countyRanked
              .filter((p) => p.slug !== place.slug)
              .map((p) => `${p.name} (${p.miles} miles)`)
              .join(", ")}.`
          : "",
        neighbors.length
          ? `A job that starts in ${place.name} and finishes in ${neighbors[0].name} is about a ${neighbors[0].miles}-mile move for the same truck. Tell dispatch if the drop and the pickup are in different communities so the route is booked once.`
          : `Tell dispatch the street and the debris type so the route from Brooksville is booked against the real address.`,
      ].filter(Boolean),
    },
  ];

  if (city && (city.intro || city.neighborhoods.length)) {
    sections.push({
      heading: `Neighborhoods we already run in ${place.name}`,
      paragraphs: [
        city.intro,
        city.neighborhoods.length
          ? `Named areas on the ${place.name} run include ${city.neighborhoods.join(", ")}. Those names are how the office files the stop — use them when you call if the street sits inside one.`
          : "",
      ].filter(Boolean),
    });
  }

  if (service) {
    const proof = service.proof.map((point) => point.replace(/\.$/, "")).join(". ") + ".";
    const price = service.pricing
      ? `The published price line for this service is: ${service.pricing}.`
      : service.category === "dumpster"
        ? publishedRates()
        : "This service is quoted from the Brooksville yard after the address and scope are known — there is no national price list.";
    sections.push({
      heading: `${service.name} on a ${place.name} job`,
      paragraphs: [
        service.promise,
        proof,
        price,
        `The truck still leaves ${SITE.address.city} and drives about ${miles} miles ${direction} before it reaches ${place.name}. Same- or next-business-day is the scheduling goal across that haul, not a guarantee that ignores the address.`,
      ],
    });
  }

  const faqs: DossierFaq[] = [
    {
      q: `How far is ${place.name} from Hoopers' Brooksville yard?`,
      a: `${place.name} is about ${miles} miles ${direction} of ${SITE.address.street}. ${kind[0].toUpperCase()}${kind.slice(1)} work in ${county?.name ?? "this county"} is booked from that yard. Call ${SITE.phone} with the street address.`,
    },
  ];

  if (neighbors.length) {
    faqs.push({
      q: `Which communities are closest to ${place.name}?`,
      a: neighborLine,
    });
  }

  if (city?.neighborhoods.length) {
    faqs.push({
      q: `Which ${place.name} neighborhoods does Hoopers cover?`,
      a: `The ${place.name} names already on the dispatch list are ${city.neighborhoods.join(", ")}. If your street is outside those names, it can still be quoted — give the address.`,
    });
  }

  if (service?.pricing) {
    faqs.push({
      q: `What does ${service.name.toLowerCase()} cost in ${place.name}?`,
      a: `${service.pricing}. ${place.name} is about ${miles} miles ${direction} of Brooksville. ${PRICING_TERMS.contractorNote}`,
    });
  } else if (service?.category === "dumpster") {
    faqs.push({
      q: `What does a dumpster cost in ${place.name}?`,
      a: `${publishedRates()} The container is hauled about ${miles} miles ${direction} from Brooksville.`,
    });
  }

  return { lead, sections, faqs, miles, direction, kind, neighbors, county, city };
}

export function countyDossier(county: County): DossierSection[] {
  const places = placesByCounty(county.slug);
  const ranked = places
    .map((p) => ({ place: p, miles: Math.round(distanceFromHQ(p)) }))
    .sort((a, b) => a.miles - b.miles);
  const closest = ranked[0];
  const farthest = ranked[ranked.length - 1];
  const counts = places.reduce<Record<string, number>>((acc, p) => {
    const label = placeTypeLabel(p);
    acc[label] = (acc[label] ?? 0) + 1;
    return acc;
  }, {});
  const mix = Object.entries(counts)
    .map(([label, n]) => `${n} ${n === 1 ? label : label === "city" ? "cities" : `${label}s`}`)
    .join(", ");

  return [
    {
      heading: `How ${county.name} is dispatched`,
      paragraphs: [
        county.blurb,
        `The county seat is ${county.seat}. Hoopers does not keep a yard in ${county.seat} — every truck for these ${places.length} communities leaves ${SITE.address.street} in Brooksville.`,
        closest && farthest
          ? `Inside this county, ${closest.place.name} is the closest community we serve to the yard at about ${closest.miles} miles. ${farthest.place.name} is the farthest at about ${farthest.miles} miles.`
          : "",
        mix ? `Our coverage includes ${mix}.` : "",
        ranked.length
          ? ranked
              .map((row) => `${row.place.name}: ${placeTypeLabel(row.place)}, about ${row.miles} miles from the yard`)
              .join(". ") + "."
          : "",
      ].filter(Boolean),
    },
  ];
}
