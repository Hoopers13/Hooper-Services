import { SITE } from "@/lib/site";

export const LEADCONNECTOR_CONTACT_WEBHOOK_URL =
  process.env.LEADCONNECTOR_CONTACT_WEBHOOK_URL;

export type LeadPayload = {
  name: string;
  phone: string;
  email?: string;
  city: string;
  service: string;
  size?: string;
  message?: string;
};

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "Lead", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

export async function forwardLeadToLeadConnector(data: LeadPayload): Promise<void> {
  if (!LEADCONNECTOR_CONTACT_WEBHOOK_URL) {
    throw new Error("LeadConnector webhook is not configured");
  }
  const { firstName, lastName } = splitName(data.name);
  const body: Record<string, string> = {
    firstName,
    lastName,
    name: data.name,
    phone: data.phone,
    city: data.city,
    service: data.service,
    source: SITE.url,
    form: "contact",
  };

  if (data.email) body.email = data.email;
  if (data.size) body.dumpsterSize = data.size;
  if (data.message) body.message = data.message;

  const res = await fetch(LEADCONNECTOR_CONTACT_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `LeadConnector webhook failed (${res.status})${detail ? `: ${detail.slice(0, 200)}` : ""}`
    );
  }
}
