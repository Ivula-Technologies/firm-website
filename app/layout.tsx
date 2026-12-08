import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/Reveal";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

const display = localFont({ src: "./fonts/manrope-latin-wght-normal.woff2", variable: "--font-display", weight: "200 800", display: "swap" });
const serif = localFont({ src: "./fonts/source-serif-4-latin-wght-normal.woff2", variable: "--font-serif", weight: "200 900", display: "swap" });
const body = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", variable: "--font-body", weight: "100 900", display: "swap" });

const isPreview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brand} | Accounting, tax, advisory and ESG in Nairobi`, template: `%s | ${site.brand}` },
  description: site.description,
  applicationName: site.brand,
  openGraph: { type: "website", siteName: site.brand, locale: "en_KE" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  // Preview deployments (every branch and pull request) stay out of search results.
  ...(isPreview ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { themeColor: "#0A1B33" };

const org = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${site.url}/#organization`,
  name: site.brand,
  legalName: site.legalName,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/opengraph-image.png`,
  email: site.email,
  ...(site.phone ? { telephone: site.phone } : {}),
  areaServed: { "@type": "Country", name: "Kenya" },
  address: { "@type": "PostalAddress", streetAddress: "Upper Hill", addressLocality: "Nairobi", addressCountry: "KE" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
  ],
  knowsAbout: services.map((s) => s.title),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <SiteAnalytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
