import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PlayerProvider } from "@/components/Player";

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
      <body>
        <PlayerProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </PlayerProvider>
      </body>
    </html>
  );
}
