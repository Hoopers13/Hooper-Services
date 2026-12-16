import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";
import { SERVICES } from "@/lib/services";
import { asset } from "@/lib/media";

export function ServicesGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.slug} delay={i * 0.04}>
            <Link
              href={`/services#${s.slug}`}
              className="group relative block overflow-hidden rounded-2xl border border-line bg-ink-soft hover:border-brand/60 transition-colors h-full"
            >
              <div className="relative aspect-[5/3] overflow-hidden">
                <Image
                  src={asset(s.image)}
                  alt={s.title}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <span className="absolute top-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/70 backdrop-blur border border-line-strong">
                  <Icon className="h-5 w-5 text-brand" />
                </span>
              </div>
              <div className="p-5 md:p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground group-hover:text-brand transition-colors">
                    {s.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-foreground/40 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <p className="mt-2 text-sm text-foreground/70">{s.short}</p>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
