"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CalendarX2 } from "lucide-react";
import type { EnrichedEvent } from "@/lib/types";
import { TRIVIA_CATEGORIES } from "@/lib/types";
import { toPktDateKey } from "@/lib/format";
import { EventCard } from "./EventCard";

interface UpcomingEventsSectionProps {
  events: EnrichedEvent[];
  areas: string[];
}

export function UpcomingEventsSection({ events, areas }: UpcomingEventsSectionProps) {
  const [selectedArea, setSelectedArea] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");

  const filtered = useMemo(() => {
    return events.filter((event) => {
      if (selectedArea !== "All" && event.venue?.area !== selectedArea) return false;
      if (selectedCategory !== "All" && event.category !== selectedCategory) return false;
      if (selectedDate && toPktDateKey(event.startTime) !== selectedDate) return false;
      return true;
    });
  }, [events, selectedArea, selectedCategory, selectedDate]);

  const featured = filtered[0] ?? null;
  const rest = filtered.slice(1, 5);

  const hasFilters =
    selectedArea !== "All" || selectedCategory !== "All" || selectedDate !== "";

  return (
    <div>
      {/* Compact filter bar */}
      <div className="mb-8 flex flex-col gap-3 rounded-2xl border-2 border-ink bg-cream-deep p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 flex-1">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              Area in Lahore
            </span>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm font-semibold text-ink"
            >
              <option value="All">All Areas</option>
              {areas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              Category
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm font-semibold text-ink"
            >
              <option value="All">All Categories</option>
              {TRIVIA_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              Date
            </span>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm font-semibold text-ink"
            />
          </label>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setSelectedArea("All");
              setSelectedCategory("All");
              setSelectedDate("");
            }}
            className="rounded-xl border-2 border-ink bg-ink px-4 py-2 text-xs font-bold text-yellow hover:bg-orange hover:text-cream transition-colors"
          >
            Reset
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink/40 bg-cream-deep/60 px-6 py-14 text-center">
          <CalendarX2 className="h-10 w-10 text-orange-deep" />
          <h3 className="mt-3 font-display text-xl font-bold text-ink">
            No trivia nights match those filters yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-muted">
            Try clearing a filter or browse the full schedule. New Lahore cafe nights drop every
            week.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedArea("All");
              setSelectedCategory("All");
              setSelectedDate("");
            }}
            className="mt-4 rounded-full border-2 border-ink bg-yellow px-5 py-2 text-xs font-bold text-ink"
          >
            Show all upcoming nights
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {featured && <EventCard event={featured} variant="featured" />}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.slice(0, 3).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-8 flex justify-center sm:justify-end">
        <Link
          href="/events"
          className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-6 py-3 text-sm font-bold text-cream brutal-shadow-sm hover-lift hover:bg-orange"
        >
          See full event calendar
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
