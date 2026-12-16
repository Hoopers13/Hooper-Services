import { PROCESS } from "@/lib/services";
import { Reveal } from "./reveal";

export function ProcessSteps() {
  return (
    <div className="relative grid gap-5 md:grid-cols-3">
      {/* connector line on desktop */}
      <div
        aria-hidden
        className="hidden md:block absolute top-[60px] left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent"
      />
      {PROCESS.map((p, i) => {
        const Icon = p.icon;
        const isBlue = i % 2 === 1;
        return (
          <Reveal key={p.step} delay={i * 0.08}>
            <div className="group relative h-full rounded-2xl border border-line bg-ink-soft p-7 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[var(--shadow-lift)] transition-all duration-300">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-foreground/40">{p.step}</span>
                <span
                  className={`relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-line-strong bg-background ${
                    isBlue ? "pulse-ring-blue" : "pulse-ring"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${
                      isBlue ? "text-blue-300" : "text-brand"
                    }`}
                  />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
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
