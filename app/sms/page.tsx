import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/company";
import { SmsOptInForm } from "@/components/sms-optin-form";

export const metadata: Metadata = {
  title: "Text Updates — SISU Ventures",
  description: "Sign up to receive text messages from SISU RE FUND 1 LLC (d/b/a SISU Ventures) about your property, offers, appointments, and transactions.",
  alternates: { canonical: "/sms" },
};

export default function SmsPage() {
  return (
    <LegalPage
      eyebrow="Text updates"
      title="Get text updates from SISU Ventures"
      showDates={false}
      intro={
        <p>
          Prefer to talk by text? Enter your details below to receive text messages from SISU RE FUND 1 LLC
          (d/b/a SISU Ventures)
          about your property, offers, appointment reminders, and transaction updates. Message
          frequency varies. Message and data rates may apply. Reply STOP to opt out at any time, or HELP for help. Questions? Call{" "}
          <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>. See
          our <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/terms#sms">Terms &amp; Conditions</Link>.
        </p>
      }
    >
      <SmsOptInForm />
    </LegalPage>
  );
}
