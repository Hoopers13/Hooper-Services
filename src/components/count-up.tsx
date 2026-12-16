"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Target numeric value. */
  to: number;
  /** Optional fixed prefix / suffix (e.g. "$", "%", "+"). */
  prefix?: string;
  suffix?: string;
  /** Decimal places. */
  decimals?: number;
  /** Animation duration in seconds. */
  duration?: number;
  className?: string;
};

/**
 * Number that counts up from 0 once it scrolls into view.
 * Honors prefers-reduced-motion (renders the final value statically).
 */
export function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.6,
  className,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString()
  );
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
