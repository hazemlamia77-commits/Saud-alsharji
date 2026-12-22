import type { Metadata, Viewport } from "next";
import "./globals.css";

import "@fontsource-variable/archivo";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";

import { LanguageProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#17181C",
};

export const metadata: Metadata = {
  title: {
    default: "Saud Alsharji Bureau — Where Vision Meets Precision",
    template: "%s | Saud Alsharji Bureau",
  },
  description:
    "Saud Alsharji Bureau — Architectural Design. Engineering Consultancy. Design & Supervision. Muscat, Sultanate of Oman. Where Vision Meets Precision.",
  keywords: [
    "architecture",
    "engineering consultancy",
    "design and supervision",
    "Muscat",
    "Oman",
    "architectural design",
    "Saud Alsharji Bureau",
  ],
  openGraph: {
    title: "Saud Alsharji Bureau — Where Vision Meets Precision",
    description:
      "Architectural Design. Engineering Consultancy. Design & Supervision. Muscat, Sultanate of Oman.",
    locale: "en_US",
    type: "website",
    siteName: "Saud Alsharji Bureau",
  },
  twitter: {
    card: "summary",
    title: "Saud Alsharji Bureau — Where Vision Meets Precision",
    description:
      "Architectural Design. Engineering Consultancy. Design & Supervision. Muscat, Oman.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Saud Alsharji Bureau",
  alternateName: "مكتب سعود الشرجي",
  description:
    "Architectural Design & Engineering Consultancy — Design and Supervision. Where Vision Meets Precision.",
  telephone: "+96894519451",
  areaServed: "Sultanate of Oman",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al Kuleiah Street / Al Khuwair",
    addressLocality: "Muscat",
    addressCountry: "OM",
  },
  sameAs: ["https://www.instagram.com/saudsharji_bureau/"],
  knowsLanguage: ["en", "ar"],
  serviceType: [
    "Architectural Design",
    "Engineering Consultancy",
    "Design & Supervision",
  ],
};

const earlyLangScript = `(function(){try{var l=localStorage.getItem("sab-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: earlyLangScript }} />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
