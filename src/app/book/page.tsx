import type { Metadata } from "next";
import { DocketShopEmbed } from "@/components/docketshop-embed";
import { Section } from "@/components/ui/section";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Dumpster Online",
  description: "Book your Hoopers dumpster rental online for your next project in Central Florida.",
  alternates: { canonical: `${SITE.url}/book` },
};

export default function BookingPage() {
  return (
    <Section eyebrow="Online booking" tone="paper" className="border-b border-line">
      <h1 className="h-display text-5xl md:text-6xl text-foreground">
        Book your dumpster.
      </h1>
      <p className="mt-5 mb-8 max-w-2xl text-lg text-foreground/75">
        Get started below to book a roll-off for your next project. Need help
        choosing a size? Call{" "}
        <a href={SITE.phoneHref} className="text-blue hover:underline">{SITE.phone}</a>.
      </p>
      <DocketShopEmbed />
    </Section>
  );
}
