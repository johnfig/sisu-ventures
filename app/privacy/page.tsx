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
  title: "Privacy Policy — SISU Ventures",
  description:
    "How SISU Ventures collects, uses, and protects personal information, including mobile phone numbers and SMS/text messaging consent.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This Privacy Policy explains how <strong>{LEGAL_NAME}</strong> (also written
          &ldquo;{LEGAL_NAME_ALT}&rdquo;), doing business as SISU Ventures, and its affiliated companies (together,
          &ldquo;SISU Ventures,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
          collect, use, share, and protect information about you when you visit{" "}
          <Link href="/">sisuventures.co</Link>, communicate with us by phone, email, or SMS/text
          message, or otherwise do business with us. By using our website or communicating with us,
          you agree to the practices described in this policy.
        </p>
      }
    >
      <section>
        <h2>1. Information we collect</h2>
        <p>We collect only the information we need to communicate with you and run our business:</p>
        <ul>
          <li>
            <strong>Contact information</strong> &mdash; your name, mobile and landline phone
            numbers, email address, and mailing address.
          </li>
          <li>
            <strong>Property and transaction information</strong> &mdash; details about real estate
            or businesses you own, are selling, buying, renting, or managing with us, and the
            information needed to complete a transaction.
          </li>
          <li>
            <strong>Communications</strong> &mdash; the content of calls, emails, and text messages
            you exchange with us, along with message dates, times, and delivery status.
          </li>
          <li>
            <strong>Consent records</strong> &mdash; when, how, and from which number you agreed to
            receive text messages, and any opt-out (STOP) or help (HELP) requests.
          </li>
          <li>
            <strong>Website usage information</strong> &mdash; standard technical data such as IP
            address, browser type, device type, pages visited, and referring pages, collected
            through server logs and basic analytics.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. How we collect information</h2>
        <ul>
          <li>
            Directly from you, when you call, email, text, or meet with us, or submit a form such as
            our <Link href="/sms">text updates opt-in form</Link>.
          </li>
          <li>
            From publicly available sources, such as county property records and other public
            records, when we research real estate opportunities.
          </li>
          <li>
            From service providers and business partners who help us operate, such as title
            companies, property managers, and closing agents, in connection with a transaction.
          </li>
          <li>Automatically, when you visit our website.</li>
        </ul>
      </section>

      <section>
        <h2>3. How we use information</h2>
        <ul>
          <li>To respond to your inquiries and communicate with you about properties or business opportunities.</li>
          <li>To evaluate, negotiate, and complete real estate and business transactions.</li>
          <li>To manage properties we own, including communicating with residents and tenants.</li>
          <li>To send appointment reminders, transaction updates, and customer-care messages.</li>
          <li>To keep records of your communication preferences, including SMS consent and opt-outs.</li>
          <li>To operate, secure, and improve our website and services.</li>
          <li>To comply with legal obligations and enforce our <Link href="/terms">Terms &amp; Conditions</Link>.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </section>

      <section className="legal-callout">
        <h2>4. SMS / text messaging and mobile information</h2>
        <p>
          If you provide your mobile phone number and agree to receive text messages from {LEGAL_NAME}{" "}
          (d/b/a SISU Ventures), we use that number only to send you the messages you agreed to receive, such as
          conversational replies, property and transaction updates, appointment scheduling and
          reminders, and customer-care messages. Message frequency varies. Message and data rates
          may apply. Reply <strong>STOP</strong> at any time to opt out, or <strong>HELP</strong>{" "}
          for help. See our <Link href="/terms#sms">Terms &amp; Conditions</Link> for full SMS
          program terms.
        </p>
        <p>
          <strong>
            No mobile information will be shared with third parties or affiliates for marketing or
            promotional purposes. Text messaging originator opt-in data and consent will not be
            shared with any third parties.
          </strong>
        </p>
        <p>
          All the above categories exclude text messaging originator opt-in data and consent; this
          information will not be shared with any third parties. We may share mobile phone numbers
          only with the service providers that deliver our text messages (such as our phone and SMS
          platform and the wireless carriers), solely so they can deliver messages on our behalf,
          and as required by law.
        </p>
      </section>

      <section>
        <h2>5. How we share information</h2>
        <p>We share personal information only as described below:</p>
        <ul>
          <li>
            <strong>Service providers</strong> who perform services for us &mdash; for example
            phone, SMS, email, hosting, and analytics providers &mdash; under obligations to keep
            the information confidential and use it only to provide services to us.
          </li>
          <li>
            <strong>Transaction parties</strong>, such as title companies, escrow and closing
            agents, attorneys, lenders, and property managers, when needed to complete a
            transaction you are part of.
          </li>
          <li>
            <strong>Legal and safety</strong> &mdash; when required by law, subpoena, or court
            order, or to protect the rights, property, or safety of SISU Ventures, you, or others.
          </li>
          <li>
            <strong>Business transfers</strong> &mdash; in connection with a merger, acquisition,
            or sale of assets, subject to this policy.
          </li>
        </ul>
        <p>
          The sharing described in this section does not include SMS opt-in data or consent, which
          is never shared with third parties as stated in Section 4.
        </p>
      </section>

      <section>
        <h2>6. Cookies and analytics</h2>
        <p>
          Our website may use essential cookies and privacy-friendly analytics to understand how the
          site is used. We do not use your information for targeted advertising. You can block or
          delete cookies through your browser settings.
        </p>
      </section>

      <section>
        <h2>7. Data retention</h2>
        <p>
          We keep personal information only as long as needed for the purposes described in this
          policy, including to keep records of transactions and of your communication preferences
          (such as opt-out requests, which we keep so we continue to honor them), or as required
          by law.
        </p>
      </section>

      <section>
        <h2>8. Data security</h2>
        <p>
          We use reasonable administrative, technical, and physical safeguards to protect personal
          information, including access controls and encrypted connections. No method of
          transmission or storage is completely secure, so we cannot guarantee absolute security.
        </p>
      </section>

      <section>
        <h2>9. Your choices and rights</h2>
        <ul>
          <li>
            <strong>Text messages</strong> &mdash; reply STOP to any message to stop receiving
            texts. You will receive one confirmation message and no further texts unless you opt
            in again.
          </li>
          <li>
            <strong>Calls and email</strong> &mdash; ask us at any time to stop calling or
            emailing you, and we will add you to our internal do-not-contact list.
          </li>
          <li>
            <strong>Access, correction, and deletion</strong> &mdash; you may ask us what personal
            information we hold about you, and ask us to correct or delete it. Depending on where
            you live (for example, California and other states with consumer privacy laws), you may
            have additional rights, and we will not discriminate against you for exercising them.
          </li>
        </ul>
        <p>
          To make a request, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may
          need to verify your identity before responding.
        </p>
      </section>

      <section>
        <h2>10. Children&rsquo;s privacy</h2>
        <p>
          Our website and services are not directed to children under 13 (or under 18 for SMS
          messaging), and we do not knowingly collect personal information from them.
        </p>
      </section>

      <section>
        <h2>11. Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The updated version will be posted
          on this page with a new &ldquo;Last updated&rdquo; date.
        </p>
      </section>

      <section>
        <h2>12. Contact us</h2>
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
