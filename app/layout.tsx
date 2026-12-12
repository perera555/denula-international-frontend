import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import { Suspense } from "react";
import Nav from "@/components/Nav";
import { TopbarAd } from "@/components/Ads";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import CookieConsent from "@/components/CookieConsent";
import { COMPANY, COMPANY_LEGAL, SITE_URL } from "@/lib/company";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Denula International (Pvt) Ltd, Kaduwela, Sri Lanka: import of vehicles, spare parts and gems, gem export, construction, real estate, inbound and outbound tours, and heavy vehicle hire and transport.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Denula International — Import, Export, Construction, Real Estate, Tours & Transport",
    template: "%s | Denula International",
  },
  description: DESCRIPTION,
  applicationName: "Denula International",
  openGraph: {
    type: "website",
    siteName: "Denula International",
    locale: "en_LK",
    url: "/",
    title: "Denula International (Pvt) Ltd",
    description: DESCRIPTION,
    images: [{ url: "/denula-logo.png", width: 487, height: 487, alt: "Denula International logo" }],
  },
  twitter: { card: "summary", title: "Denula International (Pvt) Ltd", description: DESCRIPTION, images: ["/denula-logo.png"] },
  // Search Console / Bing Webmaster verification codes, set in the hosting environment
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

// Search-engine data about the company, built only from confirmed details
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY_LEGAL.registeredName,
  alternateName: "Denula International",
  url: SITE_URL,
  logo: `${SITE_URL}/denula-logo.png`,
  image: `${SITE_URL}/denula-logo.png`,
  description: DESCRIPTION,
  email: COMPANY.emails[0],
  telephone: COMPANY.phones.map((p) => p.replace(/\s+/g, "")),
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 147/B, Welivita",
    addressLocality: "Kaduwela",
    addressCountry: "LK",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "17:00",
  },
  founder: COMPANY.directors.map((d) => ({ "@type": "Person", name: d.name, jobTitle: d.title })),
  sameAs: COMPANY_LEGAL.social.map((s) => s.url),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy">
          Skip to content
        </a>
        <div className="print:hidden">
          <Suspense fallback={<div className="h-9 bg-navy" />}>
            <TopbarAd />
          </Suspense>
        </div>
        <Nav />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <div className="print:hidden">
          <ChatWidget />
          <CookieConsent />
        </div>
      </body>
    </html>
  );
}
