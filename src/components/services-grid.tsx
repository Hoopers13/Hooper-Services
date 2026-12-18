import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";
import { SERVICES } from "@/lib/services";
import { asset } from "@/lib/media";

export function ServicesGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.slug} delay={i * 0.04} className="bg-ink-soft">
            <Link
              href={`/services#${s.slug}`}
              className="group relative flex h-full flex-col bg-ink-soft transition-colors hover:bg-ink-elevated"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={asset(s.image)}
                  alt={s.title}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                  className="object-cover grayscale-[35%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-soft/90 via-transparent to-transparent" />
                <span className="absolute top-0 left-0 font-mono text-xs font-semibold text-ink bg-brand px-2.5 py-1.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-white">
                    <Icon className="h-5 w-5 text-brand" aria-hidden />
                    {s.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-foreground/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">{s.short}</p>
              </div>
            </Link>
          </Reveal>
        );
      })}
      {/* Fill tile: with 8 services the 3-col grid leaves one gap — use it as a CTA */}
      <Link
        href="/contact"
        className="group hidden lg:flex flex-col justify-between bg-brand p-7 text-ink transition-colors hover:bg-brand-300"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70">Not on the list?</span>
        <span>
          <span className="block font-display text-3xl font-black leading-tight tracking-tight">
            Not sure what you need?
          </span>
          <span className="mt-3 block text-sm text-ink/75">
            Tell us about the job. We&apos;ll size the dumpster, scope the demo,
            or quote the load.
          </span>
        </span>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold">
          Talk to dispatch
          <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
}
