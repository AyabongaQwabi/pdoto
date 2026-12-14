import Script from 'next/script'
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PlayerProvider } from "@/components/Player";
import { SITE_URL, jsonLdScriptProps, musicGroupJsonLd, personJsonLd, webSiteJsonLd } from "@/lib/seo";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap"
});

const title = "PdotO Official Website | South African Hip Hop Artist";
const description =
  "The official archive and music store for PdotO (Siphelele Mnyande) — South African rapper and songwriter from East London. Stream and buy albums, read the journal, and find tour dates.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | PdotO"
  },
  description,
  keywords: [
    "PdotO",
    "Siphelele Mnyande",
    "South African hip hop",
    "South African rapper",
    "East London rapper",
    "PdotO music",
    "PdotO albums",
    "SA hip hop artist",
    "God bless the God Blessed Ent."
  ],
  authors: [{ name: "PdotO" }],
  creator: "PdotO",
  publisher: "PdotO",
  alternates: {
    canonical: "./"
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE_URL,
    siteName: "PdotO Official Website",
    title,
    description: "Music beyond the moment. The official archive and music store for South African rapper and songwriter PdotO.",
    images: [
      {
        url: "/images/hero-portrait.jpg",
        width: 1200,
        height: 1500,
        alt: "PdotO — South African rapper and songwriter"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Music beyond the moment. The official archive and music store for South African rapper and songwriter PdotO.",
    images: ["/images/hero-portrait.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const siteWideJsonLd = [webSiteJsonLd(), musicGroupJsonLd(), personJsonLd()];

  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScriptProps(siteWideJsonLd)}
        />
        <a href="#main-content" className="skip-link">Skip to content</a>
        <PlayerProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </PlayerProvider>
        <Analytics />
        <Script id="google-analytics" strategy="afterInteractive">{`
          (function () {
            if (location.hostname !== 'pdoto.umculo.app') return;
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            gtag('js', new Date());
            gtag('config', 'G-BC7YVC4X7L');

            var script = document.createElement('script');
            script.async = true;
            script.src = 'https://www.googletagmanager.com/gtag/js?id=G-BC7YVC4X7L';
            document.head.appendChild(script);
          })();
        `}</Script>
      </body>
    </html>
  );
}
