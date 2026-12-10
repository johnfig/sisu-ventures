import Link from "next/link";
import { ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, LEGAL_NAME } from "@/lib/company";

export const LEGAL_EFFECTIVE_DATE = "November 25, 2026";
export const LEGAL_UPDATED_DATE = "December 10, 2026";

export function LegalPage({
  title,
  intro,
  children,
  eyebrow = "Legal",
  showDates = true,
}: {
  eyebrow?: string;
  showDates?: boolean;
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="legal-shell">
      <header className="legal-header">
        <Link href="/" className="legal-brand">
          <span className="legal-dot" aria-hidden />
          SISU Ventures
        </Link>
        <nav className="legal-nav">
          <Link href="/sms">Text updates</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </header>

      <main className="legal">
        <p className="legal-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {showDates ? (
          <p className="legal-meta">
            Effective date: {LEGAL_EFFECTIVE_DATE} · Last updated: {LEGAL_UPDATED_DATE}
          </p>
        ) : (
          <div style={{ height: 24 }} />
        )}
        <div className="legal-intro">{intro}</div>
        {children}
      </main>

      <footer className="legal-footer">
        <span>
          {LEGAL_NAME} d/b/a SISU Ventures · {ADDRESS} · <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a> ·{" "}
          {new Date().getFullYear()}
        </span>
        <span className="legal-footer-links">
          <Link href="/">Home</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/sms">Text updates</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </span>
      </footer>
    </div>
  );
}
