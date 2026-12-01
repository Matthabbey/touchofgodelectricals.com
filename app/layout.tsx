import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Kaushan_Script, Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MotionProvider from "@/components/motion/MotionProvider";
import { seoKeywords } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-kaushan",
  display: "swap",
});

const title = `Electrician in Lagos: Solar, Inverter & CCTV | ${siteConfig.shortName}`;
const description = `Trusted electrician in Ajah, Lekki and across Lagos. House wiring, solar & inverter installation, wireless CCTV, earthing, lighting and maintenance. CAC-registered. Free quote: ${siteConfig.phoneDisplay}.`;
const ogImage = { url: "/images/og-image.jpg", width: 1200, height: 630, alt: `${siteConfig.brandName}: electrical, solar and CCTV installation in Lagos` };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: title, template: `%s | ${siteConfig.shortName}` },
  description,
  keywords: seoKeywords,
  applicationName: siteConfig.brandName,
  authors: [{ name: siteConfig.brandName, url: siteConfig.siteUrl }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  category: "Electrical contractor",
  formatDetection: { telephone: true, email: true, address: true },
  // Search engine ownership checks. Google is verified with the file in worker/; Bing uses this meta tag.
  verification: { other: { "msvalidate.01": "D16298D4B1F1DE395853E863302149A7" } },
  other: {
    "geo.region": "NG-LA",
    "geo.placename": "Okun-Ajah, Lagos",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: siteConfig.brandName,
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#E31E24",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG" className={`${poppins.variable} ${inter.variable} ${kaushan.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks JS as available before first paint so fade-in content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <MotionProvider>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          <Header />
          {children}
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
