import type { Metadata } from "next";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact TukkaTrivia",
  description: "Reach TukkaTrivia Lahore via WhatsApp, email, Instagram, or TikTok.",
};

export default function ContactPage() {
  const waUrl = buildWhatsAppUrl("Salam TukkaTrivia! I'd love to get in touch.");

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
        Say Salam
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
        Let&apos;s Talk Trivia
      </h1>
      <p className="mt-4 max-w-xl text-base text-muted">
        Fastest replies happen on WhatsApp — whether you&apos;re asking about a table, hosting at
        your cafe, or booking a private event.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-3xl border-2 border-ink bg-[#25D366] p-7 text-ink brutal-shadow hover-lift"
        >
          <MessageCircle className="h-8 w-8" />
          <h2 className="mt-4 font-display text-2xl font-extrabold">WhatsApp</h2>
          <p className="mt-1 text-sm font-medium">
            Confirm registrations, join waitlists, or chat directly with our team.
          </p>
          <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider">
            Open chat →
          </p>
        </a>

        <a
          href={`mailto:${SITE_CONFIG.contactEmail}`}
          className="rounded-3xl border-2 border-ink bg-yellow p-7 text-ink brutal-shadow hover-lift"
        >
          <Mail className="h-8 w-8" />
          <h2 className="mt-4 font-display text-2xl font-extrabold">Email</h2>
          <p className="mt-1 text-sm font-medium">
            Best for corporate proposals, brand sponsorships, and press inquiries.
          </p>
          <p className="mt-4 font-mono text-xs font-bold">{SITE_CONFIG.contactEmail}</p>
        </a>

        <a
          href={SITE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-3xl border-2 border-ink bg-cream p-7 brutal-shadow-sm hover-lift"
        >
          <Instagram className="h-8 w-8 text-orange-deep" />
          <h2 className="mt-4 font-display text-2xl font-extrabold text-ink">Instagram</h2>
          <p className="mt-1 text-sm text-muted">
            Weekly event drops, themes, recaps, and DMs.
          </p>
        </a>

        <a
          href={SITE_CONFIG.tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-3xl border-2 border-ink bg-ink p-7 text-cream brutal-shadow-sm hover-lift"
        >
          <MapPin className="h-8 w-8 text-yellow" />
          <h2 className="mt-4 font-display text-2xl font-extrabold">TikTok</h2>
          <p className="mt-1 text-sm text-cream/80">
            Host moments, funny answers, and Lahore crowd clips.
          </p>
        </a>
      </div>
    </div>
  );
}
