import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import { getEventBySlug } from "@/lib/data";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/config";
import { formatEventDateLong, formatEventTime, formatPkr } from "@/lib/format";
import { RegistrationForm } from "@/components/RegistrationForm";
import { DemoBadge } from "@/components/DemoBadge";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.title,
    description: `${event.theme} — ${formatEventDateLong(event.startTime)} at ${formatEventTime(
      event.startTime
    )} PKT. ${event.pricePkr > 0 ? formatPkr(event.pricePkr) : "Free"} in ${
      event.venue?.area ?? "Lahore"
    }.`,
    openGraph: {
      title: `${event.title} | TukkaTrivia Lahore`,
      description: event.theme,
      images: [{ url: event.imageUrl }],
    },
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event || event.status === "draft") {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.startTime,
    eventStatus:
      event.status === "cancelled"
        ? "https://schema.org/EventCancelled"
        : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: event.venue
      ? {
          "@type": "Place",
          name: event.venue.name,
          address: {
            "@type": "PostalAddress",
            streetAddress: event.venue.address,
            addressLocality: "Lahore",
            addressCountry: "PK",
          },
        }
      : undefined,
    offers: {
      "@type": "Offer",
      price: event.pricePkr,
      priceCurrency: "PKR",
      availability:
        event.spotsRemaining > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
      url: `${SITE_CONFIG.siteUrl}/events/${event.slug}`,
    },
    organizer: {
      "@type": "Organization",
      name: "TukkaTrivia",
      url: SITE_CONFIG.siteUrl,
    },
  };

  const askUrl = buildWhatsAppUrl(
    `Salam TukkaTrivia! I have a question about "${event.title}" (${formatEventDateLong(
      event.startTime
    )}).`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/events"
        className="mb-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all events
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left main content */}
        <div className="lg:col-span-7 space-y-8">
          <div className="overflow-hidden rounded-3xl border-2 border-ink bg-ink brutal-shadow">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-ink bg-yellow px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                {event.category}
              </span>
              <span className="rounded-full border border-ink bg-cream-deep px-3 py-0.5 font-mono text-xs font-bold text-ink">
                {event.availabilityLabel}
              </span>
              {event.isDemo && <DemoBadge label="Demo Event" />}
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
              {event.title}
            </h1>
            <p className="mt-3 text-lg font-medium text-orange-deep">{event.theme}</p>
          </div>

          {/* Key facts strip */}
          <div className="grid grid-cols-1 gap-3 rounded-2xl border-2 border-ink bg-cream-deep p-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-orange-deep" />
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                  Date
                </p>
                <p className="text-sm font-bold text-ink">{formatEventDateLong(event.startTime)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-orange-deep" />
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                  Time (Asia/Karachi)
                </p>
                <p className="text-sm font-bold text-ink">
                  {formatEventTime(event.startTime)} PKT · ~{Math.round(event.durationMinutes / 60 * 10) / 10} hrs
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-5 w-5 shrink-0 text-orange-deep" />
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                  Team Size
                </p>
                <p className="text-sm font-bold text-ink">
                  {event.teamSizeMin}–{event.teamSizeMax} players (solo welcome!)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-deep" />
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                  Venue
                </p>
                <p className="text-sm font-bold text-ink">
                  {event.venue ? `${event.venue.name} (${event.venue.area})` : "Lahore"}
                </p>
              </div>
            </div>
          </div>

          <section>
            <h2 className="font-display text-2xl font-extrabold text-ink">About this night</h2>
            <p className="mt-3 text-base leading-relaxed text-ink/85">{event.description}</p>
          </section>

          {/* Venue + Map */}
          {event.venue && (
            <section className="rounded-2xl border-2 border-ink bg-cream p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-orange-deep">
                    Location &amp; Directions
                  </p>
                  <h2 className="mt-1 font-display text-xl font-extrabold text-ink">
                    {event.venue.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted">{event.venue.address}</p>
                </div>
                {event.venue.mapLink && (
                  <a
                    href={event.venue.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-yellow px-4 py-2 text-xs font-bold text-ink hover:bg-ink hover:text-yellow transition-colors"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {event.venue.mapEmbedUrl && (
                <div className="mt-4 overflow-hidden rounded-xl border-2 border-ink bg-cream-deep">
                  <iframe
                    src={event.venue.mapEmbedUrl}
                    title={`Map for ${event.venue.name}`}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              )}
            </section>
          )}

          {/* FAQs */}
          {event.faqs.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-extrabold text-ink">Event FAQs</h2>
              <div className="mt-4 divide-y-2 divide-ink/15 rounded-2xl border-2 border-ink bg-cream">
                {event.faqs.map((faq) => (
                  <details key={faq.question} className="group p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-ink">
                      {faq.question}
                      <span className="font-mono text-lg text-orange-deep transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Cancellation policy */}
          <section className="rounded-2xl border-2 border-ink bg-cream-deep p-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
              Cancellation Policy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{event.cancellationPolicy}</p>
            <a
              href={askUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-orange-deep hover:text-ink"
            >
              <MessageCircle className="h-4 w-4" />
              Questions? Message us on WhatsApp
            </a>
          </section>
        </div>

        {/* Right sticky registration form */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <RegistrationForm event={event} />
        </aside>
      </div>
    </div>
  );
}
