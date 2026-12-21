import Image from "next/image";
import { Reveal } from "./reveal";
import { asset } from "@/lib/media";
import { cn } from "@/lib/utils";

type Shot = { src: string; alt: string; tag: string; caption: string; className?: string };

// Real jobsite photos from the Hoopers crew. The first two are the newest;
// the rest come from the existing media library.
const SHOTS: Shot[] = [
  {
    src: "/images/work-rolloff-truck-setting-dumpster.jpg",
    alt: "Hoopers roll-off truck setting a dumpster in a parking lot in the rain",
    tag: "Roll-off drop",
    caption: "Setting a can on a paved lot, rain or shine.",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/work-30-yard-dumpsters-on-jobsite.jpg",
    alt: "Two branded Hooper and Sons 30-yard roll-off dumpsters staged on a jobsite",
    tag: "30-yard pair",
    caption: "Two branded 30-yards staged on site.",
    className: "md:col-span-2",
  },
  {
    src: "/images/extra-mack-dumping-into-foundation-excavation.jpeg",
    alt: "Mack dump truck unloading into a foundation excavation",
    tag: "Site work",
    caption: "Backfill straight into the dig.",
  },
  {
    src: "/images/extra-deere-excavator-cleared-lot.jpeg",
    alt: "John Deere excavator on a freshly cleared lot",
    tag: "Land clearing",
    caption: "Lot cleared and ready to build.",
  },
  {
    src: "/images/extra-rolloff-at-new-home-construction.jpg",
    alt: "Hoopers roll-off dumpster at a new home construction site",
    tag: "New construction",
    caption: "Staged at a new home build.",
    className: "md:col-span-2",
  },
  {
    src: "/images/extra-lonestar-trailer-loaded-by-cat-skidsteer.jpg",
    alt: "Cat skid-steer loading debris onto a trailer",
    tag: "Haul-off",
    caption: "Loaded up and hauled off.",
    className: "md:col-span-2",
  },
];

export function WorkGallery() {
  return (
    <div className="grid auto-rows-[220px] gap-3 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-4">
      {SHOTS.map((s, i) => (
        <Reveal key={s.src} delay={i * 0.05} className={cn("h-full", s.className)}>
          <figure className="group relative h-full overflow-hidden rounded-xl bg-ink-soft">
            <Image
              src={asset(s.src)}
              alt={s.alt}
              fill
              sizes={i < 2 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 100vw"}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <figcaption className="absolute bottom-0 left-0 right-0 p-5">
              <span className="inline-block bg-brand px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                {s.tag}
              </span>
              <span className="mt-2 block text-sm font-medium text-white/90">{s.caption}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
