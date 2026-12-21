import { cn } from "@/lib/utils";
import { Container } from "./container";

export type SectionTone = "dark" | "white" | "soft" | "paper" | "ink";

export function Section({
  className,
  innerClassName,
  children,
  id,
  eyebrow,
  tone = "white",
}: {
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  id?: string;
  eyebrow?: string;
  /** "dark" is a legacy alias for "white" (the site was dark-first before v4). */
  tone?: SectionTone;
}) {
  const tones: Record<SectionTone, string> = {
    dark: "bg-background text-foreground",
    white: "bg-background text-foreground",
    soft: "bg-ink-soft text-foreground",
    paper: "bg-paper text-foreground",
    ink: "bg-ink on-dark",
  };
  return (
    <section id={id} className={cn("relative scroll-mt-24 py-16 md:py-24", tones[tone], className)}>
      <Container className={innerClassName}>
        {eyebrow && (
          <div className={cn("label-tick mb-5", tone === "ink" ? "text-white/70" : "text-ink-muted")}>
            {eyebrow}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

/** Standard section heading row: big title left, short intro + link right. */
export function SectionHead({
  title,
  intro,
  action,
  className,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-5 md:grid-cols-12 md:items-end", className)}>
      <h2 className="h-display text-3xl md:text-5xl md:col-span-7">{title}</h2>
      {(intro || action) && (
        <div className="md:col-span-5 md:pl-6">
          {intro && <p className="text-[17px] leading-relaxed opacity-75">{intro}</p>}
          {action && <div className="mt-3">{action}</div>}
        </div>
      )}
    </div>
  );
}
