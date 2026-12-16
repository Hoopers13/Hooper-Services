import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section tone="dark" className="pt-32 md:pt-40 min-h-[80vh]">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-brand">404</p>
        <h1 className="h-display text-5xl md:text-7xl mt-4 text-foreground">
          We can&apos;t find that page.
        </h1>
        <p className="mt-5 text-foreground/75">
          Looks like that one rolled off the truck. Head back home or grab a
          quote — we&apos;ll take it from there.
        </p>
        <div className="mt-8 flex gap-3">
          <Button href="/" withArrow>Back home</Button>
          <Link href="/contact" className="self-center text-brand hover:underline">
            Get a quote
          </Link>
        </div>
      </div>
    </Section>
  );
}
