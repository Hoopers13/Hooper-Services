"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { NAV, SISTER_SITE, SITE } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "top-0 backdrop-blur-md bg-ink/90 border-b border-line shadow-[0_8px_30px_-20px_rgba(0,0,0,0.8)]"
          : "top-9 bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8 h-16 md:h-20">
        <Link href="/" className="flex items-center group" aria-label={SITE.name}>
          <span className="relative h-[200px] w-[200px] md:h-[240px] md:w-[240px] shrink-0">
            <Image
              src="/brand/logo.png"
              alt={SITE.name}
              fill
              sizes="240px"
              className="object-contain"
              priority
            />
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative px-3 py-2 text-sm font-medium text-foreground/80 hover:text-white transition-colors after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-brand"
          >
            <Phone className="h-4 w-4 text-brand" />
            {SITE.phone}
          </a>
          <Button href="/book" size="sm" withArrow>
            Book a Dumpster
          </Button>
        </div>

        <button
          aria-label="Open menu"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong text-foreground"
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-ink/97 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between px-5 h-16">
              <span className="text-sm uppercase tracking-[0.2em] text-ink-muted">Menu</span>
              <button
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
              }}
              className="px-5 mt-6 flex flex-col gap-1"
            >
              {NAV.map((item) => (
                <motion.div
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-3xl font-extrabold tracking-tight hover:text-brand border-b border-line"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
            <div className="px-5 mt-8 flex flex-col gap-3">
              <Button href={SITE.phoneHref} variant="primary" size="lg" withPhone>
                {SITE.phone}
              </Button>
              <Link href="/book" onClick={() => setOpen(false)} className="inline-flex h-14 items-center justify-center rounded-lg border border-line-strong text-base font-semibold hover:border-brand hover:text-brand">
                Book a Dumpster
              </Link>
              {/* Cross-site referral to the sister concrete business. Desktop shows
                  this in the announcement bar; the drawer covers mobile. */}
              <a
                href={SISTER_SITE.url}
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
                className="group mt-3 flex items-center justify-between gap-3 rounded-xl border border-line-strong bg-ink-elevated px-4 py-3.5 transition-colors hover:border-line-yellow"
              >
                <span className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                    Looking for {SISTER_SITE.prompt}?
                  </span>
                  <span className="mt-0.5 text-base font-semibold tracking-tight group-hover:text-brand">
                    Visit {SISTER_SITE.name}
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
