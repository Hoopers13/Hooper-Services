"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X, CalendarDays } from "lucide-react";
import { NAV, SISTER_SITE, SITE } from "@/lib/site";
import { DUMPSTERS } from "@/lib/dumpsters";
import { cn } from "@/lib/utils";

const twenty = DUMPSTERS.find((d) => d.slug === "20-yard");

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href !== "/" && !href.includes("#") && (pathname === href || pathname?.startsWith(href + "/"));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 border-b border-line",
        scrolled && "shadow-[0_6px_24px_-18px_rgba(20,22,26,0.45)]"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 md:px-8 h-16 md:h-[72px]">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${SITE.name} — home`}>
          <Image
            src="/brand/logo-dark.png"
            alt={SITE.name}
            width={927}
            height={200}
            priority
            className="h-8 w-auto md:h-9"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-md px-3 py-2 text-[15px] font-medium transition-colors hover:bg-ink-soft",
                isActive(item.href) ? "text-ink" : "text-ink/70 hover:text-ink",
                "after:absolute after:left-3 after:right-3 after:-bottom-[15px] after:h-[3px] after:bg-brand after:transition-transform",
                isActive(item.href) ? "after:scale-x-100" : "after:scale-x-0"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="hidden xl:flex flex-col items-end leading-tight pr-2 text-right"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Call dispatch
            </span>
            <span className="text-[15px] font-bold text-ink hover:text-blue">{SITE.phone}</span>
          </a>
          <a
            href={SITE.phoneHref}
            className="xl:hidden inline-flex h-10 items-center gap-2 rounded-lg border border-line-strong px-3.5 text-sm font-semibold text-ink hover:border-ink"
          >
            <Phone className="h-4 w-4" /> {SITE.phone}
          </a>
          <Link
            href="/book"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-600"
          >
            <CalendarDays className="h-4 w-4" /> Book online
          </Link>
        </div>

        <button
          aria-label="Open menu"
          aria-expanded={open}
          className="lg:hidden md:ml-0 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong text-ink"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-white"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between border-b border-line px-5 h-16">
              <Image src="/brand/logo-dark.png" alt="" width={927} height={200} className="h-8 w-auto" />
              <button
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {twenty?.priceFrom && (
              <div className="mx-5 mt-5 rounded-xl bg-brand-50 border border-line-yellow px-4 py-3 text-sm text-ink">
                Flat-rate roll-offs from <strong>${twenty.priceFrom}</strong> — delivery, pickup &amp; {twenty.tonsIncluded} tons included. 14 days residential · 30 days commercial.
              </div>
            )}

            <nav className="px-5 mt-3 flex flex-col" aria-label="Mobile">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center justify-between py-4 text-xl font-semibold border-b border-line">
                Home
              </Link>
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 text-xl font-semibold border-b border-line"
                >
                  {item.label}
                  <ArrowUpRight className="h-4 w-4 text-ink/40" />
                </Link>
              ))}
            </nav>
            <div className="px-5 mt-6 grid gap-3 pb-10">
              <a href={SITE.phoneHref} className="inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-ink text-base font-semibold text-white">
                <Phone className="h-4 w-4" /> Call {SITE.phone}
              </a>
              <Link href="/book" onClick={() => setOpen(false)} className="inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-brand text-base font-semibold text-white">
                <CalendarDays className="h-4 w-4" /> Book a dumpster online
              </Link>
              <a
                href={SISTER_SITE.url}
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
                className="group mt-2 flex items-center justify-between gap-3 rounded-xl border border-line-strong px-4 py-3.5"
              >
                <span className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Looking for {SISTER_SITE.prompt}?
                  </span>
                  <span className="mt-0.5 text-base font-semibold">Visit {SISTER_SITE.name}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-blue" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
