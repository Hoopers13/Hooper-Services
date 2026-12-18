"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** stagger between words in seconds */
  stagger?: number;
  /** highlight a span of words [start, endExclusive] in brand color */
  highlight?: [number, number];
  /** color a span of words [start, endExclusive] red */
  red?: [number, number];
  /** "word" (default) or "char" for letter-by-letter */
  by?: "word" | "char";
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
};

const containerVariants: Variants = {
  hidden: {},
  show: (custom: number) => ({
    transition: {
      staggerChildren: custom,
      delayChildren: 0,
    },
  }),
};

const childVariants: Variants = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Reveal text word-by-word (or char-by-char) with a clip mask.
 * Designed for hero & section headlines so they feel kinetic, not static.
 */
export function MotionText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  highlight,
  red,
  by = "word",
  as: As = "span",
}: Props) {
  const reduce = useReducedMotion();
  const units =
    by === "word" ? text.split(" ").map((w) => w + " ") : Array.from(text);
  const isRed = (i: number) => red !== undefined && i >= red[0] && i < red[1];

  if (reduce) {
    if (!red) return <As className={className}>{text}</As>;
    return (
      <As className={className}>
        {units.map((unit, i) => (
          <span key={i} className={isRed(i) ? "text-red-600" : undefined}>
            {unit}
          </span>
        ))}
      </As>
    );
  }

  return (
    <As className={cn("inline-block", className)}>
      <motion.span
        className="inline-block"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        variants={containerVariants}
        custom={stagger}
        transition={{ delay }}
      >
        {units.map((unit, i) => {
          const inHighlight =
            highlight !== undefined && i >= highlight[0] && i < highlight[1];
          return (
            <span
              key={i}
              className="inline-block overflow-hidden align-baseline"
            >
              <motion.span
                variants={childVariants}
                className={cn(
                  "inline-block",
                  inHighlight && "text-gradient-brand",
                  isRed(i) && "text-red-600"
                )}
              >
                {unit === " " ? "\u00A0" : unit}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </As>
  );
}
