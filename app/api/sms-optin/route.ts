import { put } from "@vercel/blob";
import { randomUUID } from "crypto";
import { SMS_CONSENT_TEXT, SMS_CONSENT_VERSION } from "@/lib/sms-consent";

// Normalize a US number to E.164 (+1XXXXXXXXXX), or null if it isn't one.
function toE164(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success, store nothing.
  if (clean(body.company)) return Response.json({ ok: true });

  const firstName = clean(body.firstName, 80);
  const lastName = clean(body.lastName, 80);
  const phone = toE164(clean(body.phone, 40));
  const email = clean(body.email, 200);
  const property = clean(body.property, 300);

  if (!firstName || !lastName) {
    return Response.json({ error: "Please enter your first and last name." }, { status: 400 });
  }
  if (!phone) {
    return Response.json({ error: "Please enter a valid 10-digit US mobile number." }, { status: 400 });
  }
  if (body.consent !== true) {
    return Response.json({ error: "Please check the box to agree to receive text messages." }, { status: 400 });
  }

  const now = new Date();
  const record = {
    type: "sms_opt_in",
    receivedAt: now.toISOString(),
    firstName,
    lastName,
    phone,
    email: email || null,
    property: property || null,
    consent: { agreed: true, version: SMS_CONSENT_VERSION, text: SMS_CONSENT_TEXT },
    source: {
      page: "https://sisuventures.co/sms",
      ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
      userAgent: req.headers.get("user-agent"),
    },
  };

  try {
    await put(`sms-opt-ins/${now.toISOString()}-${phone}-${randomUUID().slice(0, 8)}.json`, JSON.stringify(record, null, 2), {
      access: "private",
      contentType: "application/json",
    });
  } catch (err) {
    console.error("sms-optin: failed to store record", err);
    return Response.json({ error: "Something went wrong. Please try again or email us." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
