import { PROCESS } from "@/lib/services";
import { Reveal } from "./reveal";

export function ProcessSteps() {
  return (
    <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
      {/* connector line on desktop */}

      {PROCESS.map((p, i) => {
        const Icon = p.icon;
        return (
          <Reveal key={p.step} delay={i * 0.08}>
            <div className="group relative h-full border-t-2 border-line-strong pt-7 transition-colors duration-300 hover:border-brand">
              <div className="flex items-center justify-between">
                <span className="font-display text-6xl font-black leading-none text-white/15 transition-colors group-hover:text-brand">
                  {p.step}
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-ink">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-white">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{p.body}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
