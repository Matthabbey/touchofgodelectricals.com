import type { Metadata } from "next";
import Link from "next/link";
import { telLink, siteConfig, waLink } from "@/lib/site-config";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="section-padding not-found-page">
      <div className="container not-found-box">
        <p className="not-found-code">404</p>
        <h1 className="section-title">This page could not be found</h1>
        <p className="section-subtitle">
          The link may be old or mistyped. Head back to the home page, or reach us directly for a free quote.
        </p>
        <div className="hero-ctas not-found-actions">
          <Link href="/" className="btn btn-red btn-lg">
            Back to home
            <Icon name="arrow" />
          </Link>
          <a href={waLink()} className="btn btn-whatsapp btn-lg" target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            Chat on WhatsApp
          </a>
          <a href={telLink()} className="btn btn-outline-blue btn-lg">
            <Icon name="phone" />
            {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </main>
  );
}
