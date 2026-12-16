import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { SITE } from "@/lib/site";
import { forwardLeadToLeadConnector } from "@/lib/lead-webhook";

const LeadSchema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().min(7).max(40),
  email: z.string().email().optional().or(z.literal("")),
  city: z.string().min(1).max(80),
  service: z.string().min(1).max(80),
  size: z.string().max(40).optional().or(z.literal("")),
  message: z.string().max(4000).optional().or(z.literal("")),
  company_website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = LeadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // Honeypot — silently accept and drop
  if (data.company_website) {
    return NextResponse.json({ ok: true });
  }

  let webhookOk = false;
  try {
    await forwardLeadToLeadConnector(data);
    webhookOk = true;
  } catch (err) {
    console.error("[lead] LeadConnector webhook failed", err);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL ?? "dumpster@hooperandsonsconcrete.com";
  const from = process.env.LEAD_FROM_EMAIL ?? "Hoopers Website <contact@hooper-services.com>";

  let emailOk = false;
  if (apiKey) {
    const resend = new Resend(apiKey);
    const subject = `New quote request — ${data.service} · ${data.city}`;
    const text = [
      `New lead from hooper-services.com`,
      `--------------------------------`,
      `Name:     ${data.name}`,
      `Phone:    ${data.phone}`,
      `Email:    ${data.email || "—"}`,
      `City:     ${data.city}`,
      `Service:  ${data.service}`,
      `Size:     ${data.size || "—"}`,
      ``,
      `Message:`,
      data.message || "—",
    ].join("\n");

    try {
      const { error } = await resend.emails.send({
        from,
        to: [to],
        replyTo: data.email || undefined,
        subject,
        text,
      });
      if (error) throw new Error(error.message);
      emailOk = true;
    } catch (err) {
      console.error("[lead] resend.send failed", err);
    }
  } else {
    console.warn("[lead] RESEND_API_KEY not set; skipping email notification.");
  }

  if (webhookOk || emailOk) {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { error: "Couldn't send right now. Please call us at " + SITE.phone },
    { status: 502 }
  );
}
