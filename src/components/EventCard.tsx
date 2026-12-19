import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, MapPin } from "lucide-react";
import type { EnrichedEvent } from "@/lib/types";
import { formatEventDate, formatEventTime, formatPkr } from "@/lib/format";
import { DemoBadge } from "./DemoBadge";

interface EventCardProps {
  event: EnrichedEvent;
  variant?: "default" | "featured";
}

export function EventCard({ event, variant = "default" }: EventCardProps) {
  const toneClass =
    event.availabilityTone === "full"
      ? "bg-ink text-cream"
      : event.availabilityTone === "low"
        ? "bg-orange text-cream"
        : event.availabilityTone === "cancelled"
          ? "bg-muted text-cream"
          : "bg-cream text-ink";

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-cream brutal-shadow-sm hover-lift ${
        variant === "featured" ? "md:flex-row" : ""
      }`}
    >
      <Link
        href={`/events/${event.slug}`}
        className={`relative block overflow-hidden bg-ink border-b-2 border-ink ${
          variant === "featured"
            ? "aspect-[4/3] md:aspect-auto md:w-[46%] md:border-b-0 md:border-r-2"
            : "aspect-[4/3]"
        }`}
      >
        <img
          src={event.imageUrl}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-ink bg-cream px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
            {event.category}
          </span>
          {event.isDemo && <DemoBadge compact />}
        </div>
        <span
          className={`absolute bottom-3 left-3 rounded-full border border-ink px-2.5 py-1 font-mono text-[11px] font-bold ${toneClass}`}
        >
          {event.availabilityLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-orange-deep" />
              {formatEventDate(event.startTime)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-orange-deep" />
              {formatEventTime(event.startTime)} PKT
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-extrabold leading-snug tracking-tight text-ink">
            <Link
              href={`/events/${event.slug}`}
              className="hover:text-orange-deep transition-colors"
            >
              {event.title}
            </Link>
          </h3>

          <p className="mt-1.5 text-sm text-muted line-clamp-2">{event.theme}</p>

          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink/85">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-orange" />
            <span>
              {event.venue ? `${event.venue.name} · ${event.venue.area}` : "Lahore"}
            </span>
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <div>
            <p className="font-display text-lg font-extrabold text-ink leading-none">
              {formatPkr(event.pricePkr)}
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              {event.priceLabel}
            </p>
          </div>
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-yellow px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-yellow"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
