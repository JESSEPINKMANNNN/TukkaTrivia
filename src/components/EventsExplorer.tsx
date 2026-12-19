"use client";

import { useMemo, useState } from "react";
import { CalendarX2, Search } from "lucide-react";
import type { EnrichedEvent } from "@/lib/types";
import { TRIVIA_CATEGORIES } from "@/lib/types";
import { toPktDateKey } from "@/lib/format";
import { EventCard } from "./EventCard";

interface EventsExplorerProps {
  events: EnrichedEvent[];
  areas: string[];
  initialCategory?: string;
  initialArea?: string;
}

export function EventsExplorer({
  events,
  areas,
  initialCategory = "All",
  initialArea = "All",
}: EventsExplorerProps) {
  const [search, setSearch] = useState("");
  const [area, setArea] = useState(initialArea);
  const [category, setCategory] = useState(initialCategory);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((event) => {
      if (area !== "All" && event.venue?.area !== area) return false;
      if (category !== "All" && event.category !== category) return false;
      const pktDate = toPktDateKey(event.startTime);
      if (dateFrom && pktDate < dateFrom) return false;
      if (dateTo && pktDate > dateTo) return false;
      if (q) {
        const hay = `${event.title} ${event.theme} ${event.category} ${event.venue?.name ?? ""} ${
          event.venue?.area ?? ""
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [events, search, area, category, dateFrom, dateTo]);

  const hasFilters =
    search.trim() !== "" ||
    area !== "All" ||
    category !== "All" ||
    dateFrom !== "" ||
    dateTo !== "";

  function resetAll() {
    setSearch("");
    setArea("All");
    setCategory("All");
    setDateFrom("");
    setDateTo("");
  }

  return (
    <div>
      {/* Search + filter controls */}
      <div className="mb-8 rounded-2xl border-2 border-ink bg-cream-deep p-5 brutal-shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <label className="flex flex-col gap-1 md:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              Search events
            </span>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Theme, title, or Lahore area…"
                className="w-full rounded-xl border-2 border-ink bg-cream py-2.5 pl-9 pr-3 text-sm font-medium text-ink placeholder:text-muted/70"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              Area
            </span>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="rounded-xl border-2 border-ink bg-cream px-3 py-2.5 text-sm font-semibold text-ink"
            >
              <option value="All">All areas</option>
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              Category
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border-2 border-ink bg-cream px-3 py-2.5 text-sm font-semibold text-ink"
            >
              <option value="All">All categories</option>
              {TRIVIA_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              From date
            </span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="rounded-xl border-2 border-ink bg-cream px-3 py-2.5 text-sm font-semibold text-ink"
            />
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              To date
            </span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="rounded-xl border-2 border-ink bg-cream px-3 py-2.5 text-sm font-semibold text-ink"
            />
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <p className="font-mono text-xs text-muted">
            Showing <strong className="text-ink">{filtered.length}</strong> upcoming{" "}
            {filtered.length === 1 ? "night" : "nights"} · sorted soonest first
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="font-mono text-xs font-bold uppercase tracking-wider text-orange-deep underline underline-offset-4 hover:text-ink"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink/40 bg-cream-deep/50 px-6 py-16 text-center">
          <CalendarX2 className="h-12 w-12 text-orange-deep" />
          <h2 className="mt-4 font-display text-2xl font-extrabold text-ink">
            No matching trivia nights found
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted">
            We couldn&apos;t find an upcoming night matching your filters. Clear your search to see
            every scheduled Lahore event.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 rounded-full border-2 border-ink bg-yellow px-6 py-2.5 text-sm font-bold text-ink brutal-shadow-sm hover-lift"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
