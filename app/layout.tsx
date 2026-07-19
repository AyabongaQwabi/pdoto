import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PlayerProvider } from "@/components/Player";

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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: {
    default: "PdotO Official Website",
    template: "%s | PdotO"
  },
  description: "The official archive and music store for South African rapper and songwriter PdotO, born Siphelele Mnyande.",
  openGraph: {
    title: "PdotO Official Website",
    description: "Music beyond the moment.",
    images: ["/images/hero-portrait.jpg"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <PlayerProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </PlayerProvider>
      </body>
    </html>
  );
}
