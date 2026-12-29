import Link from "next/link";
import { AFFILIATE_TRACKING } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand-mark" aria-label="ExactCartPart home">
          <span className="brand-bolt">⬢</span>
          <span>
            <strong>
              EXACT<span>CART</span>PART
            </strong>
            <small>SHOP COUNTER · FITMENT FIRST</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Primary">
          <Link href="/carts">Cart models</Link>
          <Link href="/parts">Parts index</Link>
          <Link href="/guides">Buyer guides</Link>
          <Link href="/serial-decoder">Serial decoder</Link>
          <Link href="/specs">Specs</Link>
        </nav>
        <Link href="/serial-decoder" className="header-cta">
          Identify my cart <span>→</span>
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link href="/" className="footer-brand">
          EXACT<span>CART</span>PART
        </Link>
        <p>
          Fitment notes for the cart on the lift. Check the serial, voltage and old part before you
          order.
        </p>
        <div className="footer-links">
          <Link href="/carts">Cart index</Link>
          <Link href="/parts">Parts index</Link>
          <Link href="/guides">Buyer guides</Link>
          <Link href="/serial-decoder">Serial decoder</Link>
          <Link href="/specs">Shop specs</Link>
          <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ExactCartPart · Independent reference</span>
        <span>{AFFILIATE_TRACKING.note}</span>
      </div>
    </footer>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-lede">{description}</p>}
    </div>
  );
}

export function Notice({
  tone = "plain",
  children,
}: {
  tone?: "plain" | "amber" | "green";
  children: React.ReactNode;
}) {
  return <aside className={`notice notice-${tone}`}>{children}</aside>;
}
