import { Check, AlertTriangle, Phone, Weight } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * "What goes in" guide. Every line is drawn from rules the site already
 * publishes (frozen service copy + dumpster data) — not a generic list:
 *  - C&D cans take mixed construction + household debris
 *  - concrete, block, brick and dirt go in the heavy-duty can
 *  - prohibited list + mattress/appliance surcharge note (dumpsters FAQ)
 *  - load stays below the rim so the tarp and road are legal
 */
const COLUMNS = [
  {
    icon: Check,
    tone: "ok" as const,
    title: "Goes in a standard 20 or 30-yard",
    items: [
      "Household junk & furniture",
      "Drywall, lumber & framing",
      "Cabinets, fixtures & trim",
      "Flooring",
      "Roofing shingles",
      "Remodel & cleanout debris",
    ],
  },
  {
    icon: Weight,
    tone: "heavy" as const,
    title: "Heavy stuff — order the concrete (HD) can",
    items: [
      "Concrete slabs & chunks",
      "Block & brick",
      "Dirt",
      "Foundation & footing waste",
    ],
    note: "The concrete can has no dump fee and no weight limit. In a standard can, these hit the weight allowance long before the box looks full.",
  },
  {
    icon: AlertTriangle,
    tone: "ask" as const,
    title: "Not allowed in any can",
    items: [
      "Tires & batteries",
      "Paint & oils",
      "Asbestos",
      "Refrigerants",
      "Hazardous materials",
    ],
    note: "Mattresses & appliances may carry a small surcharge — call to confirm before you load them.",
  },
];

const toneCls = {
  ok: "bg-white border-line [--icon:var(--brand-blue)]",
  heavy: "bg-white border-line [--icon:var(--ink)]",
  ask: "bg-brand-50 border-line-yellow [--icon:#9A6B00]",
};

export function ItemsGuide() {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {COLUMNS.map(({ icon: Icon, tone, title, items, note }) => (
          <div key={title} className={`rounded-2xl border p-6 shadow-[var(--shadow-card)] ${toneCls[tone]}`}>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-ink-soft">
                <Icon className="h-5 w-5 text-[var(--icon)]" aria-hidden />
              </span>
              <h3 className="font-display text-lg font-extrabold leading-tight tracking-tight text-ink">{title}</h3>
            </div>
            <ul className="mt-5 space-y-2.5">
              {items.map((it) => (
                <li key={it} className="flex items-start gap-2.5 text-[15px] text-ink/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--icon)]" aria-hidden />
                  {it}
                </li>
              ))}
            </ul>
            {note && <p className="mt-5 border-t border-line pt-4 text-sm text-ink-muted">{note}</p>}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-line bg-ink-soft px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-ink/85">
          <strong className="text-ink">Loading rule:</strong> keep debris below the rim so the tarp goes on and the truck is road-legal.
        </p>
        <a href={SITE.phoneHref} className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-blue hover:underline">
          <Phone className="h-4 w-4" /> Not sure? Ask dispatch
        </a>
      </div>
    </div>
  );
}

/** Project → size matcher. Rows come from each container's `bestFor` list. */
export function SizeHelper() {
  const rows: { project: string; size: string; why: string }[] = [
    { project: "Kitchen or bath remodel, garage cleanout", size: "20-yard", why: "About 6–7 pickup loads — fits a tight driveway" },
    { project: "Full-house cleanout, 2+ room remodel", size: "20-yard", why: "Our most-requested size for mixed debris" },
    { project: "Mid-size roof tear-off", size: "20-yard", why: "Shingles are heavy — 2 tons included" },
    { project: "New construction, additions", size: "30-yard", why: "About 9–10 pickup loads, higher walls for bulky items" },
    { project: "Whole-home demo debris, estate cleanout", size: "30-yard", why: "3 tons included, 22 ft box" },
    { project: "Concrete, block, brick or dirt", size: "20-yard HD", why: "No dump fee, no weight limit — quoted by the load" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
      <table className="w-full text-left text-[15px]">
        <caption className="sr-only">Which dumpster size fits your project</caption>
        <thead className="bg-ink-soft text-xs uppercase tracking-[0.12em] text-ink-muted">
          <tr>
            <th scope="col" className="px-5 py-3 font-semibold">Your project</th>
            <th scope="col" className="px-5 py-3 font-semibold">Size</th>
            <th scope="col" className="hidden px-5 py-3 font-semibold md:table-cell">Why</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.project}>
              <th scope="row" className="px-5 py-3.5 font-medium text-ink">
                {r.project}
                <span className="mt-0.5 block text-sm font-normal text-ink-muted md:hidden">{r.why}</span>
              </th>
              <td className="px-5 py-3.5">
                <span className="inline-flex whitespace-nowrap rounded-md bg-brand px-2.5 py-1 text-sm font-bold text-ink">{r.size}</span>
              </td>
              <td className="hidden px-5 py-3.5 text-ink-muted md:table-cell">{r.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
