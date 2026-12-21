import type { Metadata } from "next";
import { brand } from "@/lib/brand";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${brand.name} - Free Online Games, No Download`,
    template: `%s | ${brand.name}`
  },
  description:
    "Play free browser games instantly on KhelDuniya. Puzzle, arcade, racing and board games for phone and desktop. No download, no install - just tap and play.",
  keywords: ["free games", "online games", "browser games", "puzzle games", "play games free"],
  openGraph: {
    type: "website",
    siteName: brand.name,
    title: `${brand.name} - ${brand.tagline}`,
    description: brand.positioning,
    url: brand.siteUrl
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-body">
        <Header />
        <main className="relative mx-auto w-full max-w-7xl px-3 pb-24 sm:px-5 lg:pb-0">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
