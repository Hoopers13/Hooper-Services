"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { MagneticButton } from "./magnetic-button";
import { MotionText } from "./motion-text";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/media";

type Props = {
  video?: string;
  poster?: string;
  eyebrow?: string;
  title: string;
  highlight?: [number, number];
  red?: [number, number];
  subtitle?: React.ReactNode;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  proof?: { eyebrow: string; value: string; note: string };
  align?: "left" | "center";
  height?: "tall" | "short";
};

export function VideoHero({
  video = "/videos/hero-aerial-dumpster.mp4",
  poster = "/images/home-hoopers-truck-with-rolloff-jobsite.jpg",
  eyebrow,
  title,
  highlight,
  red,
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
      <div className="absolute inset-0 -z-20 md:hidden" aria-hidden="true">
        <Image src={poster} alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
      </div>
      <video
        className="absolute inset-0 -z-20 hidden h-full w-full object-cover opacity-60 md:block"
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

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/55 to-ink" aria-hidden />
      <div className="absolute inset-0 -z-10 mesh-bg opacity-80 mix-blend-screen" aria-hidden />
      <div className="absolute inset-0 -z-10 grain opacity-60" aria-hidden />

      <motion.div
        aria-hidden
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-blue/30 blur-[140px]"
      />
      <motion.div
        aria-hidden
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.55, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute bottom-[-180px] right-[-120px] h-[520px] w-[520px] rounded-full bg-brand/25 blur-[160px]"
      />

      <div className="relative flex min-h-[94vh] md:min-h-screen items-end pb-24 md:pb-32 pt-28">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8 grid gap-10 lg:grid-cols-12 items-end">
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
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-background/40 backdrop-blur px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-foreground/90 mb-6"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand pulse-ring" />
                {eyebrow}
              </motion.div>
            )}

            <MotionText
              as="h1"
              text={title}
              highlight={highlight}
              red={red}
              by="word"
              stagger={0.07}
              className="h-display text-5xl sm:text-6xl md:text-7xl lg:text-[96px] text-white"
            />

            {subtitle && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="mt-7 max-w-2xl text-lg md:text-xl text-foreground/85 leading-relaxed"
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
                  className="ml-1 inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-foreground/80 hover:text-brand"
                >
                  {secondaryCta.label} <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.85 }}
              className={cn(
                "mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground/75",
                align === "center" && "justify-center"
              )}
            >
              <span>Same-day delivery goal</span>
              <span className="hidden sm:inline text-foreground/30">·</span>
              <span>Flat-rate pricing</span>
            </motion.div>
          </div>

          {proof && (
            <motion.aside
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 hidden md:block"
            >
              <div className="relative float-y">
                <div className="absolute -inset-4 rounded-3xl conic-ring" aria-hidden />
                <div className="relative rounded-3xl border border-line-strong bg-ink-elevated/80 backdrop-blur-xl p-7 shadow-[var(--shadow-lift)]">
                  <div className="text-xs uppercase tracking-[0.2em] text-blue-300 font-mono">
                    {proof.eyebrow}
                  </div>
                  <div className="mt-3 h-display text-6xl lg:text-7xl text-white">
                    {proof.value}
                  </div>
                  <div className="mt-4 text-sm text-foreground/70 leading-relaxed">
                    {proof.note}
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                    {[
                      { v: "20 yd", l: "$600" },
                      { v: "30 yd", l: "$700" },
                      { v: "20 yd HD", l: "Call" },
                    ].map((b) => (
                      <div
                        key={b.v}
                        className="rounded-xl border border-line bg-background/40 px-2 py-3"
                      >
                        <div className="text-[10px] uppercase tracking-[0.18em] text-foreground/50">
                          {b.v}
                        </div>
                        <div className="mt-1 font-semibold text-brand">{b.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-[10px] tracking-[0.3em] uppercase text-foreground/50"
      >
        Scroll
        <span className="block h-8 w-px bg-foreground/30" />
      </motion.div>
    </section>
  );
}
