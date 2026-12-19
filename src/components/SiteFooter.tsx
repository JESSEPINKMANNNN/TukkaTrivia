"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/config";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const waUrl = buildWhatsAppUrl("Salam TukkaTrivia! Reaching out from the website.");

  return (
    <footer className="border-t-2 border-ink bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              Lahore&apos;s loudest, friendliest live cafe trivia nights. Real hosts, clever
              questions, zero awkward networking — just good friends and lucky guesses.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-yellow">
              <MapPin className="h-3.5 w-3.5" />
              Lahore, Pakistan · PKT (UTC+5)
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/events" className="text-cream/80 hover:text-yellow transition-colors">
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-cream/80 hover:text-yellow transition-colors">
                  Community &amp; Ranks
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-cream/80 hover:text-yellow transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream/80 hover:text-yellow transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
              Work With Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/partner" className="text-cream/80 hover:text-yellow transition-colors">
                  Partner Your Cafe
                </Link>
              </li>
              <li>
                <Link
                  href="/private-events"
                  className="text-cream/80 hover:text-yellow transition-colors"
                >
                  Private Events
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-cream/80 hover:text-yellow transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-cream/80 hover:text-yellow transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
              Say Salam
            </h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cream/85 hover:text-yellow transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-orange" />
                WhatsApp Us
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="flex items-center gap-2 text-cream/85 hover:text-yellow transition-colors"
              >
                <Mail className="h-4 w-4 text-orange" />
                {SITE_CONFIG.contactEmail}
              </a>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3 py-1.5 text-xs font-semibold hover:border-yellow hover:text-yellow transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3 py-1.5 text-xs font-semibold hover:border-yellow hover:text-yellow transition-colors"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream/15 pt-6 text-xs text-cream/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} TukkaTrivia Lahore. All rights reserved.</p>
          <p className="font-mono">
            Pre-launch build · Placeholder events, venues &amp; scores are labeled Demo.
          </p>
        </div>
      </div>
    </footer>
  );
}
