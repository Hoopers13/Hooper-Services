import Image from "next/image";
import { DUMPSTERS } from "@/lib/dumpsters";
import { Reveal } from "./reveal";
import { Button } from "./ui/button";
import { Check } from "lucide-react";
import { asset } from "@/lib/media";

export function DumpstersGrid() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {DUMPSTERS.map((d, i) => (
        <Reveal key={d.slug} delay={i * 0.06}>
          <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-ink-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[var(--shadow-lift)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-brand">{d.size} yd</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                  {d.name}
                </h3>
                <p className="mt-1 text-sm text-foreground/60">
                  {d.dims.length} × {d.dims.width} × {d.dims.height} · {d.pickupTruckEquiv}
                </p>
              </div>
              <div className="text-right shrink-0">
                {d.priceFrom !== null ? (
                  <>
                    <p className="text-3xl font-semibold text-brand leading-none">${d.priceFrom}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-foreground/50">
                      flat · ea
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-2xl font-semibold text-brand leading-none">Call</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-foreground/50">
                      for pricing
                    </p>
                  </>
                )}
              </div>
            </div>
            <div className="relative my-6 aspect-[16/10] overflow-hidden rounded-xl bg-ink">
              <Image
                src={asset(d.image)}
                alt={d.name}
                fill
                sizes="(min-width:1024px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-foreground/70 border-y border-line py-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-foreground/50">Included</p>
                <p className="mt-0.5 font-medium text-foreground">{d.tonsIncluded} ton</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-foreground/50">Rental</p>
                <p className="mt-0.5 font-medium text-foreground">
                  {d.residentialDays} day res · {d.commercialDays} day comm
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-foreground/80">
              {d.bestFor.map((b) => (
                <li key={b} className="flex gap-2">
                  <Check className="h-4 w-4 text-brand mt-0.5 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Button
                href={`/contact?size=${d.slug}`}
                variant="outline"
                size="sm"
                withArrow
                className="w-full"
              >
                Quote a {d.size}-yard
              </Button>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
