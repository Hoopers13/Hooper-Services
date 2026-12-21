"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { CITIES } from "@/lib/cities";
import { DUMPSTERS } from "@/lib/dumpsters";

type Status = "idle" | "submitting" | "ok" | "error";

export function QuoteForm({
  defaultCity,
  defaultService,
  defaultSize,
}: {
  defaultCity?: string;
  defaultService?: string;
  defaultSize?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error ?? "Something went wrong");
      setStatus("ok");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "ok") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-line-strong bg-white p-8 md:p-10 text-center shadow-[var(--shadow-card)]"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-blue" />
        <h3 className="mt-4 text-2xl font-semibold text-foreground">
          Got it — we&apos;re on it.
        </h3>
        <p className="mt-2 text-foreground/70">
          A dispatcher will text or call within one business hour. For immediate
          service, call us anytime.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-white p-6 md:p-8 space-y-5 shadow-[var(--shadow-lift)]"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" />
        <Select
          label="City / Area"
          name="city"
          defaultValue={defaultCity}
          required
          options={[
            { value: "", label: "Select your city…" },
            ...CITIES.map((c) => ({ value: c.slug, label: c.name })),
            { value: "other", label: "Other (Central Florida)" },
          ]}
        />
        <Select
          label="Service"
          name="service"
          defaultValue={defaultService}
          required
          options={[
            { value: "", label: "What do you need?" },
            { value: "roll-off-dumpsters", label: "Roll-off dumpster rental" },
            { value: "demolition", label: "Demolition" },
            { value: "excavation-site-work", label: "Excavation / site work" },
            { value: "hauling", label: "Hauling" },
            { value: "fill-dirt-delivery", label: "Fill dirt" },
            { value: "crushed-concrete", label: "Crushed concrete" },
            { value: "crushed-asphalt-millings", label: "Crushed asphalt millings" },
            { value: "commercial-construction-support", label: "Commercial / GC account" },
          ]}
        />
        <Select
          label="Dumpster size (if known)"
          name="size"
          defaultValue={defaultSize}
          options={[
            { value: "", label: "Not sure" },
            ...DUMPSTERS.map((d) => ({ value: d.slug, label: d.name })),
          ]}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs uppercase tracking-[0.18em] text-foreground/60 mb-2">
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Address, drop date, debris type, anything we should know…"
          className="w-full rounded-lg border border-line-strong bg-white px-4 py-3 text-foreground placeholder:text-ink-muted focus:border-blue focus:outline-none"
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button type="submit" size="lg" withArrow disabled={status === "submitting"} className="w-full md:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          "Request my quote"
        )}
      </Button>
      <p className="text-xs text-foreground/50">
        By submitting you agree to be contacted about your project. We never share your info.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs uppercase tracking-[0.18em] text-foreground/60 mb-2">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-line-strong bg-white px-4 py-3 text-foreground placeholder:text-ink-muted focus:border-blue focus:outline-none"
      />
    </div>
  );
}

function Select({
  label,
  name,
  options,
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs uppercase tracking-[0.18em] text-foreground/60 mb-2">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <select
        id={name}
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        className="w-full rounded-lg border border-line-strong bg-white px-4 py-3 text-foreground focus:border-blue focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
