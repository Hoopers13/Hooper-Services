"use client";

import { useEffect } from "react";

/**
 * Fires the GA4 custom events our reporting funnel cares about (MOF interactions):
 *  - phone_click   (tel: link taps)      → maps to phone_clicks in the ETL
 *  - email_click   (mailto: link taps)   → maps to email_clicks
 *  - generate_lead (contact/quote form submit) → maps to form_fills (the money event)
 *
 * Uses document-level event delegation (capture phase) so it works no matter how
 * individual pages/components render their links and forms — no per-component wiring.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function AnalyticsEvents() {
  useEffect(() => {
    const track = (name: string, params: Record<string, unknown> = {}) => {
      window.gtag?.("event", name, params);
    };

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a") as HTMLAnchorElement | null;
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click", { link_url: href });
      else if (href.startsWith("mailto:")) track("email_click", { link_url: href });
    };

    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement | null;
      // Skip failed HTML5 validation so we only count genuine lead submissions.
      if (form && typeof form.checkValidity === "function" && !form.checkValidity()) return;
      track("generate_lead", { form_id: form?.id || form?.getAttribute("name") || "quote_form" });
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  return null;
}
