import type { Place, County } from "./places";
import { distanceFromHQ, getCounty, nearbyPlaces } from "./places";
import type { PseoService } from "./services-pseo";
import { placeDossier } from "./local-facts";
import {
  TITLE_PATTERNS,
  META_PATTERNS,
  SUBHEADLINES,
  INTRO_BLOCKS,
  BODY_SHARED,
  BODY_CATEGORY,
  PAIN_SHARED,
  PAIN_CATEGORY,
  BENEFITS_SHARED,
  BENEFITS_CATEGORY,
  GEO_BLOCKS,
  AUTHORITY_BLOCKS,
  CTA_BLOCKS,
  FAQ_SHARED,
  FAQ_CATEGORY,
  PROCESS_BLOCKS,
  USE_CASES_SHARED,
  USE_CASES_CATEGORY,
  type FaqEntry,
} from "./pseo-pools";

/* ------------------------------------------------------------------ *
 * Seeded engine
 * ------------------------------------------------------------------ */

/** FNV-1a → mulberry32 PRNG. Stable, dependency-free, deterministic. */
function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h |= 0;
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic single pick. */
function pick<T>(seed: string, arr: T[]): T {
  const rand = seededRandom(seed);
  return arr[Math.floor(rand() * arr.length)];
}

/** Deterministic draw of `n` distinct items (seeded Fisher–Yates). */
function drawN<T>(seed: string, pool: T[], n: number): T[] {
  const rand = seededRandom(seed);
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(n, arr.length));
}

/** Normalize a rendered string for cross-pillar duplicate detection. */
function norm(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

/**
 * Deterministic draw of `n` items whose rendered text is NOT already present
 * in `used`. Guarantees a single page never renders the same block twice
 * across pillars. Seeded so the same URL always yields the same selection.
 * `key` maps a pool item to the text that must stay unique on the page.
 */
function drawNExcluding<T>(
  seed: string,
  pool: T[],
  n: number,
  used: Set<string>,
  key: (item: T) => string,
): T[] {
  const rand = seededRandom(seed);
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const out: T[] = [];
  for (const item of arr) {
    if (out.length >= n) break;
    const k = norm(key(item));
    if (used.has(k)) continue;
    used.add(k);
    out.push(item);
  }
  return out;
}


type Ctx = {
  svc: string;
  Svc: string;
  name: string;
  place: string;
  county: string;
  miles: number;
  promise?: string;
};

function render(t: string, c: Ctx): string {
  return t
    .replaceAll("{Svc}", c.Svc)
    .replaceAll("{svc}", c.svc)
    .replaceAll("{name}", c.name)
    .replaceAll("{place}", c.place)
    .replaceAll("{county}", c.county)
    .replaceAll("{miles}", String(c.miles))
    .replaceAll("{promise}", c.promise ?? "");
}

function ctxFor(service: PseoService, place: Place): Ctx {
  return {
    svc: service.longName.toLowerCase(),
    Svc: service.longName,
    name: service.name,
    place: place.name,
    county: getCounty(place.county)?.name ?? "Central Florida",
    miles: Math.round(distanceFromHQ(place)),
  };
}

function seed(service: PseoService, place: Place, pillar: string): string {
  return `${service.slug}-${place.slug}-${pillar}`;
}

/* ------------------------------------------------------------------ *
 * Builders
 * ------------------------------------------------------------------ */

export function buildTitle(service: PseoService, place: Place): string {
  return render(pick(seed(service, place, "title"), TITLE_PATTERNS), ctxFor(service, place));
}

export function buildMetaDescription(service: PseoService, place: Place): string {
  const ctx = { ...ctxFor(service, place), promise: service.promise };
  return render(pick(seed(service, place, "meta"), META_PATTERNS), ctx);
}

export function buildSubheadline(service: PseoService, place: Place): string {
  return render(pick(seed(service, place, "sub"), SUBHEADLINES), ctxFor(service, place));
}

/** Intro opener + density body paragraphs. */
export function buildBodyParagraphs(service: PseoService, place: Place): string[] {
  const ctx = ctxFor(service, place);
  const intro = render(pick(seed(service, place, "intro"), INTRO_BLOCKS), ctx);
  const bodyPool = [...BODY_SHARED, ...(BODY_CATEGORY[service.category] ?? [])];
  const body = drawN(seed(service, place, "body"), bodyPool, 4).map((b) => render(b, ctx));
  return [intro, ...body];
}

export function buildPainPoints(service: PseoService, place: Place): string[] {
  const ctx = ctxFor(service, place);
  const pool = [...PAIN_SHARED, ...(PAIN_CATEGORY[service.category] ?? [])];
  return drawN(seed(service, place, "pain"), pool, 3).map((b) => render(b, ctx));
}

export function buildBenefits(service: PseoService, place: Place): string[] {
  const ctx = ctxFor(service, place);
  const pool = [...BENEFITS_SHARED, ...(BENEFITS_CATEGORY[service.category] ?? [])];
  return drawN(seed(service, place, "benefit"), pool, 4).map((b) => render(b, ctx));
}

export function buildGeoBlocks(service: PseoService, place: Place): string[] {
  const ctx = ctxFor(service, place);
  return drawN(seed(service, place, "geo"), GEO_BLOCKS, 2).map((b) => render(b, ctx));
}

export function buildAuthority(service: PseoService, place: Place): string[] {
  const ctx = ctxFor(service, place);
  return drawN(seed(service, place, "authority"), AUTHORITY_BLOCKS, 2).map((b) => render(b, ctx));
}

export function buildClosing(service: PseoService, place: Place): string {
  return render(pick(seed(service, place, "cta"), CTA_BLOCKS), ctxFor(service, place));
}

export function buildProcess(service: PseoService, place: Place): string[] {
  const ctx = ctxFor(service, place);
  return drawN(seed(service, place, "process"), PROCESS_BLOCKS, 4).map((b) => render(b, ctx));
}

export function buildUseCases(service: PseoService, place: Place): string[] {
  const ctx = ctxFor(service, place);
  const pool = [...USE_CASES_SHARED, ...(USE_CASES_CATEGORY[service.category] ?? [])];
  return drawN(seed(service, place, "usecase"), pool, 6).map((b) => render(b, ctx));
}

export function buildFaq(service: PseoService, place: Place): FaqEntry[] {
  const ctx = ctxFor(service, place);
  const pool: FaqEntry[] = [...FAQ_SHARED, ...(FAQ_CATEGORY[service.category] ?? [])];
  return drawN(seed(service, place, "faq"), pool, 5).map((f) => ({
    q: render(f.q, ctx),
    a: render(f.a, ctx),
  }));
}

/* ------------------------------------------------------------------ *
 * Page orchestrator — draws every pillar with a shared de-dupe set so
 * no rendered block is ever pulled twice onto the same page. Draw counts
 * are tuned up from the individual builders for denser, maximized pages.
 * Deterministic: same URL → same page across builds and ISR cycles.
 * ------------------------------------------------------------------ */

export type PageContent = {
  localAnswer: string;
  localSections: { heading: string; paragraphs: string[] }[];
  subheadline: string;
  paragraphs: string[];
  painPoints: string[];
  benefits: string[];
  process: string[];
  useCases: string[];
  geoBlocks: string[];
  authority: string[];
  closing: string;
  faq: FaqEntry[];
};

export function buildPageContent(service: PseoService, place: Place): PageContent {
  const ctx = ctxFor(service, place);
  const used = new Set<string>();

  // Single picks first — reserve their text so multi-draw pillars can't repeat it.
  const subheadline = render(pick(seed(service, place, "sub"), SUBHEADLINES), ctx);
  used.add(norm(subheadline));

  const intro = render(pick(seed(service, place, "intro"), INTRO_BLOCKS), ctx);
  used.add(norm(intro));

  const closing = render(pick(seed(service, place, "cta"), CTA_BLOCKS), ctx);
  used.add(norm(closing));

  // Body density paragraphs (draw 7) — excludes anything already on the page.
  const bodyPool = [...BODY_SHARED, ...(BODY_CATEGORY[service.category] ?? [])];
  const body = drawNExcluding(
    seed(service, place, "body"),
    bodyPool,
    7,
    used,
    (b) => render(b, ctx),
  ).map((b) => render(b, ctx));

  const painPool = [...PAIN_SHARED, ...(PAIN_CATEGORY[service.category] ?? [])];
  const painPoints = drawNExcluding(
    seed(service, place, "pain"),
    painPool,
    6,
    used,
    (b) => render(b, ctx),
  ).map((b) => render(b, ctx));

  const benefitPool = [...BENEFITS_SHARED, ...(BENEFITS_CATEGORY[service.category] ?? [])];
  const benefits = drawNExcluding(
    seed(service, place, "benefit"),
    benefitPool,
    7,
    used,
    (b) => render(b, ctx),
  ).map((b) => render(b, ctx));

  // Process / How-It-Works (draw 4) — ordered depth pillar.
  const process = drawNExcluding(
    seed(service, place, "process"),
    PROCESS_BLOCKS,
    4,
    used,
    (b) => render(b, ctx),
  ).map((b) => render(b, ctx));

  // Use cases / Projects (draw 6) — entity-scoped depth pillar.
  const useCasePool = [...USE_CASES_SHARED, ...(USE_CASES_CATEGORY[service.category] ?? [])];
  const useCases = drawNExcluding(
    seed(service, place, "usecase"),
    useCasePool,
    6,
    used,
    (b) => render(b, ctx),
  ).map((b) => render(b, ctx));

  const geoBlocks = drawNExcluding(
    seed(service, place, "geo"),
    GEO_BLOCKS,
    5,
    used,
    (b) => render(b, ctx),
  ).map((b) => render(b, ctx));

  const authority = drawNExcluding(
    seed(service, place, "authority"),
    AUTHORITY_BLOCKS,
    4,
    used,
    (b) => render(b, ctx),
  ).map((b) => render(b, ctx));

  // FAQ (draw 8) — de-duped on the rendered question so no repeated Q on a page.
  const faqPool: FaqEntry[] = [...FAQ_SHARED, ...(FAQ_CATEGORY[service.category] ?? [])];
  const faq = drawNExcluding(
    seed(service, place, "faq"),
    faqPool,
    8,
    used,
    (f) => render(f.q, ctx),
  ).map((f) => ({ q: render(f.q, ctx), a: render(f.a, ctx) }));

  const local = placeDossier(place, service);
  used.add(norm(local.lead));

  return {
    localAnswer: local.lead,
    localSections: local.sections,
    subheadline,
    paragraphs: [intro, ...body],
    painPoints,
    benefits,
    process,
    useCases,
    geoBlocks,
    authority,
    closing,
    faq: [...local.faqs, ...faq],
  };
}

export type { County, Place };
export { nearbyPlaces, distanceFromHQ };
