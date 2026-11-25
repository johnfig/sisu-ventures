import Link from "next/link";

export const LEGAL_EFFECTIVE_DATE = "November 25, 2026";
export const CONTACT_EMAIL = "john@sisuventures.co";

export function LegalPage({
  title,
  intro,
  children,
}: {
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
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </header>

      <main className="legal">
        <p className="legal-eyebrow">Legal</p>
        <h1>{title}</h1>
        <p className="legal-meta">
          Effective date: {LEGAL_EFFECTIVE_DATE} · Last updated: {LEGAL_EFFECTIVE_DATE}
        </p>
        <div className="legal-intro">{intro}</div>
        {children}
      </main>

      <footer className="legal-footer">
        <span>SISU Ventures · {new Date().getFullYear()}</span>
        <span className="legal-footer-links">
          <Link href="/">Home</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </span>
      </footer>
    </div>
  );
}
