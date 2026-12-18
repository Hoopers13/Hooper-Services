import { cn } from "@/lib/utils";
import { Container } from "./container";

export function Section({
  className,
  innerClassName,
  children,
  id,
  eyebrow,
  tone = "dark",
}: {
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  id?: string;
  eyebrow?: string;
  tone?: "dark" | "soft" | "paper";
}) {
  const tones = {
    dark: "bg-background text-foreground",
    soft: "bg-ink-soft text-foreground",
    paper: "bg-paper text-ink",
  } as const;
  return (
    <section id={id} className={cn("relative py-20 md:py-28", tones[tone], className)}>
      <Container className={innerClassName}>
        {eyebrow && (
          <div
            className={cn(
              "label-tick mb-6",
              tone === "paper" ? "text-ink/70" : "text-foreground/70"
            )}
          >
            {eyebrow}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
