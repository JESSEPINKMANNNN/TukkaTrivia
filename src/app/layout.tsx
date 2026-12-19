import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "TukkaTrivia — Lahore's Home for Live Cafe Trivia",
    template: "%s | TukkaTrivia Lahore",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Lahore trivia",
    "trivia night Lahore",
    "cafe events Lahore",
    "things to do in Lahore",
    "private trivia events Pakistan",
    "corporate team building Lahore",
    "TukkaTrivia",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "TukkaTrivia",
    title: "TukkaTrivia — Good Friends. Great Questions. Unforgettable Nights.",
    description: SITE_CONFIG.description,
    images: [{ url: "/images/hero-trivia.svg", width: 1600, height: 900, alt: "TukkaTrivia Lahore" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-cream text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
