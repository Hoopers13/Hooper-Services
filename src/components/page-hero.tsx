import Link from "next/link";
import Image from "next/image";
import { ChevronRight, MapPin } from "lucide-react";
import { Container } from "./ui/container";
import { asset } from "@/lib/media";
import { cn } from "@/lib/utils";

export type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm text-ink-muted", className)}>
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((c, i) => (
          <li key={i} className="inline-flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
            {c.href ? (
              <Link href={c.href} className="hover:text-blue hover:underline underline-offset-2">
                {c.label}
              </Link>
            ) : (
              <span className="font-medium text-ink" aria-current="page">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Interior page header. Light paper band, breadcrumb, one H1, a short lead,
 * optional "fact chips" so the key numbers are readable at a glance, and a
 * slot for CTAs. Optional photo on the right for pages that have one.
 */
export function PageHero({
  crumbs,
  eyebrow,
  location,
  title,
  lead,
  facts,
  children,
  image,
  updated,
  className,
}: {
  crumbs?: Crumb[];
  eyebrow?: string;
  location?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  facts?: { k: string; v: string }[];
  children?: React.ReactNode;
  image?: { src: string; alt: string };
  updated?: string;
  className?: string;
}) {
  return (
    <section className={cn("border-b border-line bg-paper", className)}>
      <Container className="py-10 md:py-14">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className={cn("mt-6 grid gap-10", image && "lg:grid-cols-12 lg:items-center")}>
          <div className={cn(image ? "lg:col-span-7" : "max-w-4xl")}>
            {(eyebrow || location) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {eyebrow && <span className="label-tick text-ink-muted">{eyebrow}</span>}
                {location && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink border border-line">
                    <MapPin className="h-3.5 w-3.5 text-blue" aria-hidden /> {location}
                  </span>
                )}
              </div>
            )}
            <h1 className="mt-4 h-display text-4xl md:text-6xl text-ink">{title}</h1>
            {lead && (
              <div data-speakable className="speakable mt-5 max-w-3xl text-lg md:text-xl leading-relaxed text-ink/80">
                {lead}
              </div>
            )}
            {facts && facts.length > 0 && (
              <dl
                className="mt-7 grid max-w-3xl grid-cols-[repeat(var(--mcols),minmax(0,1fr))] gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
                style={{ "--cols": Math.min(facts.length, 4), "--mcols": facts.length === 3 ? 3 : 2 } as React.CSSProperties}
              >
                {facts.map((f) => (
                  <div key={f.k} className="bg-white px-4 py-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">{f.k}</dt>
                    <dd className="mt-1 font-display text-lg font-extrabold leading-tight text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
            {updated && <p className="mt-5 text-sm text-ink-muted">Updated {updated}</p>}
          </div>
          {image && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-ink-soft shadow-[var(--shadow-lift)]">
                <Image
                  src={asset(image.src)}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
