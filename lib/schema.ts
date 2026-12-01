import { isPlaceholder, siteConfig } from "./site-config";
import { faqs, serviceAreaNames, services } from "./content";

/**
 * Structured data (JSON-LD) for Google rich results.
 * Deliberately omits ratings, founding date and opening hours until the
 * business supplies real values. Only real social links are included.
 */

const base = siteConfig.siteUrl.replace(/\/$/, "");
const businessId = `${base}/#business`;
const websiteId = `${base}/#website`;

export function buildLocalBusinessJsonLd() {
  const sameAs = Object.values(siteConfig.socials).filter((url) => !isPlaceholder(url));

  return {
    "@context": "https://schema.org",
    "@type": ["Electrician", "LocalBusiness"],
    "@id": businessId,
    name: siteConfig.brandName,
    alternateName: [siteConfig.shortName, "Touch of God Electrical"],
    slogan: siteConfig.tagline,
    url: `${base}/`,
    image: [`${base}/images/og-image.jpg`, `${base}/images/logo-full.jpg`],
    logo: `${base}/images/logo-mark.png`,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    priceRange: "₦₦",
    currenciesAccepted: "NGN",
    paymentAccepted: "Cash, Bank transfer",
    founder: { "@type": "Person", name: siteConfig.ownerName, jobTitle: siteConfig.ownerTitle },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "CAC Business Name Registration",
      value: siteConfig.cacNumber,
    },
    knowsAbout: [
      "Electrical installation",
      "House wiring",
      "Solar power systems",
      "Hybrid inverters",
      "Lithium and tubular inverter batteries",
      "Wireless CCTV",
      "Earthing and lightning protection",
      "Interior lighting",
      "Home automation",
      "Industrial conduit wiring",
      "Distribution boards",
    ],
    description:
      "Electrical contractor in Okun-Ajah, Lagos offering electrical installation, solar and inverter systems, wireless CCTV, interior lighting, earthing and lightning protection, automation and home electrical maintenance.",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: siteConfig.addressLocality,
      addressRegion: siteConfig.addressRegion,
      addressCountry: siteConfig.addressCountry,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phoneRaw,
        contactType: "customer service",
        areaServed: "NG",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone2Raw,
        contactType: "sales",
        areaServed: "NG",
        availableLanguage: ["English"],
      },
    ],
    areaServed: serviceAreaNames.map((name) => ({ "@type": "Place", name: `${name}, Nigeria` })),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(isPlaceholder(siteConfig.mapsUrl) ? {} : { hasMap: siteConfig.mapsUrl }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Electrical services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.description,
          provider: { "@id": businessId },
          areaServed: { "@type": "City", name: siteConfig.addressLocality },
        },
      })),
    },
  };
}

/** The 4-step process as a HowTo, so answer engines can quote "how to get an installation done". */
export function buildHowToJsonLd(steps: { title: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to get an electrical, solar or CCTV installation from ${siteConfig.brandName}`,
    step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: `${base}/`,
    name: siteConfig.brandName,
    inLanguage: "en-NG",
    publisher: { "@id": businessId },
  };
}

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

/** Serialises JSON-LD safely for a <script> tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
