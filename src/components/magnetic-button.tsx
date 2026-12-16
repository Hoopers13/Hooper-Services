"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline";

type Props = {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
  withArrow?: boolean;
  withPhone?: boolean;
  /** Pixel strength of the magnetic pull on hover. */
  strength?: number;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-ink shadow-[var(--shadow-glow-yellow)] hover:shadow-[0_22px_70px_-12px_rgba(255,199,0,0.85)]",
  secondary:
    "bg-blue text-white shadow-[var(--shadow-glow-blue)] hover:shadow-[0_22px_70px_-12px_rgba(36,83,255,0.85)]",
  outline:
    "border border-line-strong text-foreground hover:border-brand hover:text-brand bg-transparent",
};

/**
 * Magnetic CTA — the button subtly tracks the cursor on hover.
 * Use sparingly for the top hero / page-end conversion buttons.
 */
export function MagneticButton({
  children,
  href,
  variant = "primary",
  className,
  withArrow,
  withPhone,
  strength = 18,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduce = useReducedMotion();
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    if (reduce) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    x.set(dx * strength);
    y.set(dy * strength);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const inner = (
    <motion.span
      style={{ x: sx, y: sy }}
      className="inline-flex items-center gap-2"
    >
      {withPhone && <Phone className="h-5 w-5" aria-hidden />}
      {children}
      {withArrow && (
        <ArrowRight
          className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </motion.span>
  );

  const cls = cn(
    "group relative inline-flex h-14 items-center justify-center rounded-full px-8 text-base font-semibold tracking-tight transition-all duration-300 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand",
    variants[variant],
    className
  );

  const external = href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
  if (external) {
    return (
      <a
        ref={ref}
        href={href}
        className={cls}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link
      ref={ref}
      href={href}
      className={cls}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {inner}
    </Link>
  );
}
