import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import {
  ADDRESS_CITY,
  ADDRESS_STREET,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  LEGAL_NAME,
  LEGAL_NAME_ALT,
} from "@/lib/company";

export const metadata: Metadata = {
  title: "Terms & Conditions — SISU Ventures",
  description:
    "Terms & Conditions for SISU RE FUND 1 LLC (d/b/a SISU Ventures) — website and SMS/text messaging program, including opt-in, opt-out (STOP), help (HELP), and message frequency.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={
        <p>
          These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use of{" "}
          <Link href="/">sisuventures.co</Link> and your participation in text messaging
          communications from <strong>{LEGAL_NAME}</strong> (also written
          &ldquo;{LEGAL_NAME_ALT}&rdquo;), doing business as SISU Ventures, and its affiliated companies (together, &ldquo;SISU
          Ventures,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By using our
          website or agreeing to receive text messages from us, you agree to these Terms and to our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      }
    >
      <section id="sms" className="legal-callout">
        <h2>1. SMS / text messaging terms</h2>

        <h3>Program description</h3>
        <p>
          <strong>{LEGAL_NAME} (d/b/a SISU Ventures) Messaging.</strong> {LEGAL_NAME}, doing business as
          SISU Ventures, sends text messages to people who
          have agreed to receive them, including property owners, buyers, sellers, residents,
          tenants, and business contacts. Messages include conversational replies to your
          inquiries, information about properties or offers you have discussed with us, appointment
          scheduling and reminders, transaction and closing updates, and customer-care messages.
        </p>

        <h3>How you opt in</h3>
        <p>
          You agree to receive text messages from {LEGAL_NAME} (d/b/a SISU Ventures) when you provide your mobile number
          to us and give consent &mdash; for example, by texting us first, by telling a member of our
          team by phone, email, or in person that we may text you, or by submitting the opt-in form at{" "}
          <Link href="/sms">sisuventures.co/sms</Link> and checking the consent box. Consent to receive text messages is not a condition of any purchase, sale, or
          service.
        </p>

        <h3>Message frequency</h3>
        <p>Message frequency varies based on your conversation and any transaction in progress.</p>

        <h3>Costs</h3>
        <p>
          <strong>Message and data rates may apply.</strong> Check your mobile plan for details.
          SISU Ventures does not charge for text messages.
        </p>

        <h3>How to opt out</h3>
        <p>
          You can cancel at any time. Reply <strong>STOP</strong> to any message (or STOPALL,
          UNSUBSCRIBE, CANCEL, END, or QUIT). You will receive one message confirming that you have
          been unsubscribed, and you will receive no further text messages from us unless you opt in
          again. To opt back in, reply <strong>START</strong> or <strong>UNSTOP</strong>.
        </p>

        <h3>How to get help</h3>
        <p>
          Reply <strong>HELP</strong> to any message for assistance, call us at{" "}
          <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>, or email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>

        <h3>Carriers</h3>
        <p>
          Wireless carriers are not liable for delayed or undelivered messages. Delivery of text
          messages is subject to effective transmission from your carrier and is not guaranteed.
          Supported carriers include all major U.S. carriers.
        </p>

        <h3>Eligibility</h3>
        <p>
          You must be at least 18 years old and the account holder of the mobile number, or have the
          account holder&rsquo;s permission, to opt in. If you change or give up your mobile number,
          please reply STOP from that number or notify us so we can update our records.
        </p>

        <h3>Privacy</h3>
        <p>
          Your information is handled as described in our <Link href="/privacy">Privacy Policy</Link>
          . No mobile information will be shared with third parties or affiliates for marketing or
          promotional purposes. Text messaging originator opt-in data and consent will not be shared
          with any third parties.
        </p>
      </section>

      <section>
        <h2>2. Use of the website</h2>
        <p>
          You may use this website for lawful, informational purposes. You agree not to misuse the
          website, interfere with its operation, attempt to gain unauthorized access to it, or use
          it to send spam or unlawful content.
        </p>
      </section>

      <section>
        <h2>3. No offer or advice</h2>
        <p>
          Content on this website and in our general communications is for information only. It is
          not an offer to buy or sell any security, real estate, or business, and it is not
          investment, legal, or tax advice. Any transaction with SISU Ventures is governed only by a
          separate written agreement signed by the parties.
        </p>
      </section>

      <section>
        <h2>4. Intellectual property</h2>
        <p>
          The SISU Ventures name, logo, and website content are owned by SISU Ventures and may not
          be copied or used without our written permission.
        </p>
      </section>

      <section>
        <h2>5. Disclaimers</h2>
        <p>
          The website and our communications are provided &ldquo;as is&rdquo; and &ldquo;as
          available,&rdquo; without warranties of any kind, to the fullest extent permitted by law.
          We do not guarantee that the website or text messaging will be uninterrupted, timely, or
          error-free.
        </p>
      </section>

      <section>
        <h2>6. Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, SISU Ventures will not be liable for any indirect,
          incidental, special, consequential, or punitive damages arising from your use of the
          website or our text messaging communications, including any delayed or undelivered
          messages.
        </p>
      </section>

      <section>
        <h2>7. Governing law</h2>
        <p>
          These Terms are governed by the laws of the United States and of the state in which SISU
          Ventures is organized, without regard to conflict-of-law rules.
        </p>
      </section>

      <section>
        <h2>8. Changes to these Terms</h2>
        <p>
          We may update these Terms from time to time. Changes take effect when posted on this page
          with a new &ldquo;Last updated&rdquo; date. Continuing to use the website or to receive
          text messages after a change means you accept the updated Terms.
        </p>
      </section>

      <section>
        <h2>9. Contact us</h2>
        <p>
          {LEGAL_NAME}, doing business as SISU Ventures
          <br />
          {ADDRESS_STREET}
          <br />
          {ADDRESS_CITY}
          <br />
          Phone: <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
          <br />
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <br />
          Website: <Link href="/">sisuventures.co</Link>
        </p>
      </section>
    </LegalPage>
  );
}
