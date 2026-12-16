import { MEDIA, type MediaKey } from "./media.generated";

/**
 * Resolve a media key to a local public asset URL.
 *
 * Accepts either:
 *  - a bare key:           asset("images/home-mack-dump-trucks-pair.jpg")
 *  - a leading-slash path: asset("/images/home-mack-dump-trucks-pair.jpg")
 *
 * Falls back to the raw input if no match is found.
 */
export function asset(key: string): string {
  const clean = key.startsWith("/") ? key.slice(1) : key;
  return (MEDIA as Record<string, string>)[clean] ?? key;
}

export type { MediaKey };
export { MEDIA };
