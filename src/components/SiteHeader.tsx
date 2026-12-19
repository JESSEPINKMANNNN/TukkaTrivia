"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { buildWhatsAppUrl } from "@/lib/config";

const NAV_LINKS = [
  { href: "/events", label: "Events" },
  { href: "/partner", label: "Partner With Us" },
  { href: "/private-events", label: "Private Events" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Admin area has its own focused chrome
  if (pathname?.startsWith("/admin")) return null;

  const waUrl = buildWhatsAppUrl(
    "Salam TukkaTrivia! I'd love to know about upcoming trivia nights in Lahore."
  );

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname?.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-ink text-cream"
                    : "text-ink hover:bg-yellow/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/events"
            className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-yellow px-4 py-1.5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5 hover:bg-orange hover:text-cream"
          >
            Find a Night
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border-2 border-ink bg-yellow text-ink"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-nav"
          className="md:hidden border-t-2 border-ink bg-ink text-cream px-4 py-5"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-display font-bold tracking-tight ${
                    active ? "bg-yellow text-ink" : "text-cream hover:bg-ink-soft"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-orange px-4 py-3 text-sm font-bold text-cream"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
