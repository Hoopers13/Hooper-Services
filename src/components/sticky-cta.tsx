"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, CalendarDays } from "lucide-react";
import { SITE } from "@/lib/site";
import Link from "next/link";

export function StickyCta() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 inset-x-4 z-40 md:hidden"
    >
      <div className="flex gap-2 rounded-xl border border-line-strong bg-white/95 backdrop-blur-xl p-1.5 shadow-[0_12px_40px_-12px_rgba(20,22,26,0.45)]">
        <a
          href={SITE.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-lg bg-ink text-white font-semibold text-sm"
        >
          <Phone className="h-4 w-4" /> Call now
        </a>
        <Link
          href="/book"
          className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-lg bg-brand text-white font-semibold text-sm"
        >
          <CalendarDays className="h-4 w-4" /> Book online
        </Link>
      </div>
    </motion.div>
  );
}
