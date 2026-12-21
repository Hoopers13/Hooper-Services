import Link from "next/link";
import Image from "next/image";
import { Container } from "./ui/container";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { CITIES } from "@/lib/cities";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-foreground">
      <div className="h-2 hazard" aria-hidden />
      <Container className="pt-16 md:pt-20">
        <div className="flex flex-col gap-6 border-b border-line pb-12 md:flex-row md:items-end md:justify-between">
          <p className="h-display text-4xl md:text-6xl text-white max-w-2xl">
            Heavy work, <span className="text-brand-300">done right.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/book"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-brand px-6 text-[15px] font-semibold text-white hover:bg-brand-600"
            >
              Book a dumpster
            </Link>
            <a
              href={SITE.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line-strong px-6 text-[15px] font-semibold text-white hover:border-brand-300 hover:text-brand-300"
            >
              <Phone className="h-4 w-4" /> {SITE.phone}
            </a>
          </div>
        </div>
      </Container>
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="relative h-14 w-44 shrink-0">
                <Image src="/brand/logo.png" alt={SITE.name} fill sizes="176px" className="object-contain object-left" />
              </span>
            </Link>
            <p className="mt-5 text-sm text-ink-muted max-w-sm">
              Hoopers Construction Services is a Construction-Based, Demolition
              and Roll-Off service for residential and commercial sites —
              family-owned in Brooksville, Florida.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 text-brand-300 mt-0.5 shrink-0" />
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`
                  )}`}
                  className="hover:text-brand-300"
                >
                  {SITE.address.street}, {SITE.address.city}, {SITE.address.region}{" "}
                  {SITE.address.postalCode}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 text-brand-300 mt-0.5 shrink-0" />
                <a href={SITE.phoneHref} className="hover:text-brand-300 font-semibold">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 text-brand-300 mt-0.5 shrink-0" />
                <a href={`mailto:${SITE.email}`} className="hover:text-brand-300">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="label-tick text-white/70">Services</h4>
            <ul className="mt-5 space-y-2 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-foreground/80 hover:text-brand-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="label-tick text-white/70">
              Service Areas
            </h4>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {CITIES.slice(0, 14).map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/service-areas/${c.slug}`}
                    className="text-foreground/80 hover:text-brand-300"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li className="col-span-2 pt-1">
                <Link href="/service-areas" className="text-brand-300 hover:underline">
                  View all 23 areas →
                </Link>
              </li>
              <li className="col-span-2">
                <Link href="/locations" className="text-brand-300 hover:underline">
                  Browse 100+ cities & communities A–Z →
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="label-tick text-white/70">Company</h4>
            <ul className="mt-5 space-y-2 text-sm">
              <li><Link href="/about" className="text-foreground/80 hover:text-brand-300">About</Link></li>
              <li><Link href="/blog" className="text-foreground/80 hover:text-brand-300">Blog</Link></li>
              <li><Link href="/contact" className="text-foreground/80 hover:text-brand-300">Contact</Link></li>
              <li><Link href="/book" className="text-foreground/80 hover:text-brand-300">Book a Dumpster</Link></li>
              <li className="pt-3">
                <Link href="/sitemap.xml" className="text-foreground/60 hover:text-brand-300">
                  Sitemap
                </Link>
              </li>
              <li>
                <Link href="/robots.txt" className="text-foreground/60 hover:text-brand-300">
                  Robots
                </Link>
              </li>
              <li>
                <Link href="/llms.txt" className="text-foreground/60 hover:text-brand-300">
                  llms.txt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-line flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <span>Family-owned · Brooksville, FL</span>
            <span aria-hidden="true">·</span>
            <span>
              Site by{" "}
              <a
                href="https://lessermedia.com"
                target="_blank"
                rel="noopener"
                className="font-semibold text-foreground/80 hover:text-brand-300"
              >
                Lesser Media
              </a>
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
