"use client";
import { useState } from "react";
import Link from "next/link";
import { SMS_CONSENT_TEXT } from "@/lib/sms-consent";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

export function SmsOptInForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/sms-optin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: f.get("firstName"),
          lastName: f.get("lastName"),
          phone: f.get("phone"),
          email: f.get("email"),
          property: f.get("property"),
          company: f.get("company"),
          consent: f.get("consent") === "yes",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus({ kind: "done" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.kind === "done") {
    return (
      <div className="legal-callout" role="status">
        <h2>You&rsquo;re signed up</h2>
        <p>
          Thanks. A member of the SISU Ventures team will text you shortly. Reply <strong>STOP</strong>{" "}
          at any time to opt out, or <strong>HELP</strong> for help.
        </p>
      </div>
    );
  }

  return (
    <form className="optin-form" onSubmit={onSubmit} noValidate={false}>
      <div className="optin-row">
        <label>
          First name
          <input name="firstName" autoComplete="given-name" required maxLength={80} />
        </label>
        <label>
          Last name
          <input name="lastName" autoComplete="family-name" required maxLength={80} />
        </label>
      </div>
      <label>
        Mobile phone number
        <input name="phone" type="tel" autoComplete="tel-national" inputMode="tel" placeholder="(555) 555-5555" required />
      </label>
      <label>
        <span>
          Email <span className="optin-optional">(optional)</span>
        </span>
        <input name="email" type="email" autoComplete="email" maxLength={200} />
      </label>
      <label>
        <span>
          Property address <span className="optin-optional">(optional)</span>
        </span>
        <input name="property" autoComplete="street-address" maxLength={300} />
      </label>

      {/* Honeypot, hidden from people. */}
      <input name="company" tabIndex={-1} autoComplete="off" className="optin-hp" aria-hidden />

      <label className="optin-consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          {SMS_CONSENT_TEXT} See our <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/terms#sms">Terms &amp; Conditions</Link>.
        </span>
      </label>

      {status.kind === "error" && (
        <p className="optin-error" role="alert">
          {status.message}
        </p>
      )}

      <button type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Submitting…" : "Sign up for text updates"}
      </button>
    </form>
  );
}
