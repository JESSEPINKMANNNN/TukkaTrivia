import type { Metadata } from "next";
import { listEvents, listVenues } from "@/lib/data";
import { EventsExplorer } from "@/components/EventsExplorer";
import { DemoBadge } from "@/components/DemoBadge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Upcoming Trivia Nights in Lahore",
  description:
    "Browse and filter upcoming TukkaTrivia cafe nights across Gulberg, DHA, Johar Town, and Model Town in Lahore. Register your team in under two minutes.",
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; area?: string }>;
}) {
  const params = await searchParams;
  const events = listEvents();
  const venues = listVenues();
  const areas = Array.from(new Set(venues.map((v) => v.area)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-orange-deep">
              Lahore Schedule · Asia/Karachi
            </p>
            <DemoBadge label="Demo Schedule" compact />
          </div>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
            Find Your Trivia Night
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Upcoming live events at cafes across Lahore. Past nights are automatically hidden so you
            only see spots you can grab right now.
          </p>
        </div>
      </header>

      <EventsExplorer
        events={events}
        areas={areas}
        initialCategory={params.category || "All"}
        initialArea={params.area || "All"}
      />
    </div>
  );
}
