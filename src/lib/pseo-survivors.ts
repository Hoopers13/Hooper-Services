

import { PSEO_SERVICES } from "./services-pseo";

const SERVICE_SLUGS = new Set(PSEO_SERVICES.map((s) => s.slug));

export function isServiceSlug(slug: string): boolean {
  return SERVICE_SLUGS.has(slug);
}

export function isSurvivor(_service: string, _place: string): boolean {
  return false;
}

export function survivorParams(): { service: string; place: string }[] {
  return [];
}

export const SURVIVOR_COUNT = 0;
