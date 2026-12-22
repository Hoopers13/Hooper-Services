"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { MagneticButton } from "./magnetic-button";
import { MotionText } from "./motion-text";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/media";
import { DUMPSTERS } from "@/lib/dumpsters";

type Props = {
  video?: string;
  poster?: string;
  eyebrow?: string;
  title: string;
  highlight?: [number, number];
  subtitle?: React.ReactNode;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  proof?: { eyebrow: string; value: string; note: string };
  align?: "left" | "center";
  height?: "tall" | "short";
};

const EASE = [0.16, 1, 0.3, 1] as const;

// Flat-rate ladder shown in the hero price card — prices come straight from
// lib/dumpsters so the card can never drift from the dumpster pages.
const USE: Record<string, string> = {
  "20-yard": "Cleanouts · remodels · roofs",
  "30-yard": "New builds · big demo",
  "20-yard-hd": "Concrete · dirt · block",
};
const RATES = DUMPSTERS.map((d) => ({
  size: d.slug === "20-yard-hd" ? "20-yard HD" : `${d.size}-yard`,
  use: USE[d.slug] ?? d.name,
  price: d.priceFrom !== null ? `$${d.priceFrom}` : "Call",
}));

export function VideoHero({
  video = "/videos/hero-aerial-dumpster.mp4",
  poster = "/images/home-hoopers-truck-with-rolloff-jobsite.jpg",
  eyebrow,
  title,
  highlight,
  subtitle,
  primaryCta = { href: "/contact", label: "Get a free quote" },
  secondaryCta,
  proof,
  align = "left",
  height = "tall",
}: Props) {
  const reduce = useReducedMotion();

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-ink",
        height === "tall" ? "min-h-[94vh] md:min-h-screen" : "min-h-[70vh]"
      )}
    >
      {/* Media */}
      <div className="absolute inset-0 -z-20 md:hidden" aria-hidden="true">
        <Image src={asset(poster)} alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
      </div>
      <video
        className="absolute inset-0 -z-20 hidden h-full w-full object-cover opacity-55 md:block"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={asset(poster)}
        aria-hidden="true"
      >
        <source src={asset(video)} type="video/mp4" />
      </video>

      {/* Legibility: strong left-to-right scrim + bottom fade, quiet grid on top */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/30" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/40" aria-hidden />
      <div className="absolute inset-0 -z-10 mesh-bg opacity-[0.18] mix-blend-screen" aria-hidden />

      <div className="relative flex min-h-[94vh] md:min-h-screen items-end pb-16 md:pb-24 pt-32">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8 grid gap-12 lg:grid-cols-12 items-end">
          <div
            className={cn(
              "lg:col-span-8",
              align === "center" && "lg:col-span-12 text-center mx-auto"
            )}
          >
            {eyebrow && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="label-tick mb-7 text-white/80"
              >
                {eyebrow}
              </motion.div>
            )}

            <MotionText
              as="h1"
              text={title}
              highlight={highlight}
              by="word"
              stagger={0.07}
              className="h-display text-[52px] leading-[0.95] sm:text-7xl md:text-8xl lg:text-[112px] text-white"
            />

            {subtitle && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="mt-8 max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed"
              >
                {subtitle}
              </motion.p>
            )}

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className={cn(
                "mt-10 flex flex-wrap gap-3 items-center",
                align === "center" && "justify-center"
              )}
            >
              <MagneticButton href={primaryCta.href} variant="primary" withArrow>
                {primaryCta.label}
              </MagneticButton>
              <MagneticButton href={SITE.phoneHref} variant="secondary" withPhone>
                {SITE.phone}
              </MagneticButton>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="ml-1 inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-white/80 underline decoration-white/25 underline-offset-4 hover:text-brand-300 hover:decoration-brand-300"
                >
                  {secondaryCta.label} <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </motion.div>

            <motion.ul
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.85 }}
              className={cn(
                "mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-white/75",
                align === "center" && "justify-center"
              )}
            >
              {["Local delivery from Brooksville", "Flat-rate pricing", "Family-owned in Brooksville"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-brand-300" aria-hidden />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>

          {proof && (
            <motion.aside
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
              className="lg:col-span-4 hidden md:block"
            >
              <div className="overflow-hidden rounded-xl border border-line-strong bg-ink/85 backdrop-blur-md shadow-[var(--shadow-lift)]">
                <div className="h-1.5 hazard" aria-hidden />
                <div className="p-7">
                  <div className="label-tick text-white/70">{proof.eyebrow}</div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="h-display text-7xl text-white">{proof.value}</span>
                    <span className="text-sm text-white/60">flat</span>
                  </div>
                  <p className="mt-3 text-sm text-white/70 leading-relaxed">{proof.note}</p>
                  <ul className="mt-6 divide-y divide-line border-y border-line">
                    {RATES.map((r) => (
                      <li key={r.size} className="flex items-center justify-between gap-4 py-3">
                        <div>
                          <p className="text-sm font-semibold text-white">{r.size}</p>
                          <p className="text-xs text-white/55">{r.use}</p>
                        </div>
                        <span className="font-display text-lg font-extrabold text-brand-300">{r.price}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/dumpsters"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-brand-300"
                  >
                    Compare sizes <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          )}
        </div>
      </div>
    </section>
  );
}
