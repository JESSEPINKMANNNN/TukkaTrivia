"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Calendar,
  Download,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageCircle,
  PartyPopper,
  Plus,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import type {
  EnrichedEvent,
  EventStatus,
  InquiryStatus,
  LeaderboardEntry,
  PartnershipInquiry,
  PrivateEventInquiry,
  Registration,
  RegistrationStatus,
  Venue,
} from "@/lib/types";
import { LAHORE_AREAS, TRIVIA_CATEGORIES } from "@/lib/types";
import type { AdminSession } from "@/lib/auth";
import { formatEventDate, formatEventTime, formatPkr } from "@/lib/format";
import { BrandLogo } from "@/components/BrandLogo";
import { DemoBadge } from "@/components/DemoBadge";

type Tab =
  | "overview"
  | "events"
  | "registrations"
  | "partnerships"
  | "private"
  | "venues"
  | "leaderboard";

interface AdminDashboardProps {
  session: AdminSession;
  initialEvents: EnrichedEvent[];
  initialVenues: Venue[];
  initialRegistrations: Registration[];
  initialPartnerships: PartnershipInquiry[];
  initialPrivateInquiries: PrivateEventInquiry[];
  initialLeaderboard: LeaderboardEntry[];
  stats: {
    upcomingEvents: number;
    totalEvents: number;
    pendingRegistrations: number;
    confirmedSeats: number;
    newPartnerInquiries: number;
    newPrivateInquiries: number;
    venuesCount: number;
  };
}

const IMAGE_PRESETS = [
  { label: "General Knowledge Poster", value: "/images/event-general.svg" },
  { label: "Music & Pop Culture Poster", value: "/images/event-popculture.svg" },
  { label: "Movies & TV Poster", value: "/images/event-movies.svg" },
  { label: "Pakistani Culture Poster", value: "/images/event-desi.svg" },
  { label: "Fandom Special Poster", value: "/images/event-fandom.svg" },
  { label: "Sports Night Poster", value: "/images/event-sports.svg" },
];

export function AdminDashboard({
  session,
  initialEvents,
  initialVenues,
  initialRegistrations,
  initialPartnerships,
  initialPrivateInquiries,
  initialLeaderboard,
  stats,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [events, setEvents] = useState(initialEvents);
  const [venues, setVenues] = useState(initialVenues);
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [partnerships, setPartnerships] = useState(initialPartnerships);
  const [privateInquiries, setPrivateInquiries] = useState(initialPrivateInquiries);
  const [leaderboard, setLeaderboard] = useState(initialLeaderboard);
  const [toast, setToast] = useState<string | null>(null);

  // Filters
  const [regEventFilter, setRegEventFilter] = useState("all");
  const [regStatusFilter, setRegStatusFilter] = useState("all");

  // New Event form
  const [showNewEvent, setShowNewEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    theme: "",
    category: TRIVIA_CATEGORIES[0] as string,
    description: "",
    venueId: initialVenues[0]?.id || "",
    startTime: "2027-01-20T19:30",
    durationMinutes: 150,
    pricePkr: 1500,
    priceLabel: "per person",
    capacity: 48,
    teamSizeMin: 2,
    teamSizeMax: 6,
    imageUrl: IMAGE_PRESETS[0].value,
    status: "published" as EventStatus,
    isDemo: false,
  });

  // New Venue form
  const [newVenue, setNewVenue] = useState({
    name: "",
    area: LAHORE_AREAS[0] as string,
    address: "",
    capacity: 50,
    mapLink: "",
    instagram: "",
    contact: "",
    isDemo: false,
  });

  // New Leaderboard entry form
  const [newScore, setNewScore] = useState({
    teamName: "",
    eventLabel: "",
    score: 80,
    month: "2026-12",
    isDemo: false,
  });

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  async function logout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  }

  async function handleCreateEvent(e: React.FormEvent) {
    e.preventDefault();
    // Interpret datetime-local input in Asia/Karachi (+05:00)
    const pktIso = newEvent.startTime.endsWith("Z")
      ? newEvent.startTime
      : `${newEvent.startTime}:00+05:00`;
    const res = await fetch("/api/admin/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newEvent, startTime: pktIso }),
    });
    const json = await res.json();
    if (!res.ok) {
      flash(json.error || "Could not create event.");
      return;
    }
    setEvents((prev) => [...prev, json.event].sort((a, b) => a.startTime.localeCompare(b.startTime)));
    setShowNewEvent(false);
    setNewEvent((prev) => ({ ...prev, title: "", theme: "", description: "" }));
    flash("Event created!");
  }

  async function handleEventStatus(id: string, status: EventStatus) {
    const res = await fetch(`/api/admin/events/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) return flash("Could not update event status.");
    const { event } = await res.json();
    setEvents((prev) => prev.map((e) => (e.id === id ? event : e)));
    flash(`Event marked ${status}.`);
  }

  async function handleDeleteEvent(id: string, title: string) {
    if (!window.confirm(`Delete "${title}" and all its registrations? This cannot be undone.`)) {
      return;
    }
    const res = await fetch(`/api/admin/events/${id}`, { method: "DELETE" });
    const json = await res.json();
    if (!res.ok) return flash(json.error || "Delete failed.");
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setRegistrations((prev) => prev.filter((r) => r.eventId !== id));
    flash("Event deleted.");
  }

  async function handleUpdateRegistration(
    id: string,
    patch: { status?: RegistrationStatus; adminNotes?: string }
  ) {
    const res = await fetch(`/api/admin/registrations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) return flash("Update failed.");
    const { registration } = await res.json();
    setRegistrations((prev) => prev.map((r) => (r.id === id ? registration : r)));
    flash("Registration updated.");
  }

  async function handleUpdatePartner(
    id: string,
    patch: { status?: InquiryStatus; notes?: string }
  ) {
    const res = await fetch(`/api/admin/inquiries/partnership/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) return flash("Update failed.");
    const { inquiry } = await res.json();
    setPartnerships((prev) => prev.map((i) => (i.id === id ? inquiry : i)));
    flash("Partnership inquiry updated.");
  }

  async function handleUpdatePrivate(
    id: string,
    patch: { status?: InquiryStatus; notes?: string }
  ) {
    const res = await fetch(`/api/admin/inquiries/private/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) return flash("Update failed.");
    const { inquiry } = await res.json();
    setPrivateInquiries((prev) => prev.map((i) => (i.id === id ? inquiry : i)));
    flash("Private inquiry updated.");
  }

  async function handleCreateVenue(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/venues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newVenue),
    });
    const json = await res.json();
    if (!res.ok) return flash(json.error || "Could not add venue.");
    setVenues((prev) => [...prev, json.venue]);
    setNewVenue({
      name: "",
      area: LAHORE_AREAS[0],
      address: "",
      capacity: 50,
      mapLink: "",
      instagram: "",
      contact: "",
      isDemo: false,
    });
    flash("Venue added.");
  }

  async function handleDeleteVenue(id: string, name: string) {
    if (!window.confirm(`Delete venue "${name}"?`)) return;
    const res = await fetch(`/api/admin/venues/${id}`, { method: "DELETE" });
    const json = await res.json();
    if (!res.ok) return flash(json.error || "Could not delete venue.");
    setVenues((prev) => prev.filter((v) => v.id !== id));
    flash("Venue deleted.");
  }

  async function handleAddScore(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/leaderboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newScore),
    });
    const json = await res.json();
    if (!res.ok) return flash(json.error || "Could not add score.");
    setLeaderboard((prev) => [...prev, json.entry].sort((a, b) => b.score - a.score));
    setNewScore((prev) => ({ ...prev, teamName: "", eventLabel: "" }));
    flash("Score added.");
  }

  async function handleDeleteScore(id: string) {
    if (!window.confirm("Remove this leaderboard entry?")) return;
    const res = await fetch(`/api/admin/leaderboard/${id}`, { method: "DELETE" });
    if (!res.ok) return flash("Failed to delete entry.");
    setLeaderboard((prev) => prev.filter((s) => s.id !== id));
    flash("Entry removed.");
  }

  const eventMap = new Map(events.map((e) => [e.id, e]));
  const filteredRegs = registrations.filter((r) => {
    if (regEventFilter !== "all" && r.eventId !== regEventFilter) return false;
    if (regStatusFilter !== "all" && r.status !== regStatusFilter) return false;
    return true;
  });

  const csvParams = new URLSearchParams({ format: "csv" });
  if (regEventFilter !== "all") csvParams.set("eventId", regEventFilter);
  if (regStatusFilter !== "all") csvParams.set("status", regStatusFilter);

  const navItems: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "events", label: "Events", icon: Calendar },
    { id: "registrations", label: "Registrations", icon: Users },
    { id: "partnerships", label: "Cafe Inquiries", icon: Building2 },
    { id: "private", label: "Private Events", icon: PartyPopper },
    { id: "venues", label: "Venues", icon: MapPin },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-cream-deep">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b-2 border-ink bg-ink text-cream">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo inverted />
            <span className="rounded-full bg-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
              Admin · {session.role}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-cream/80 hover:text-yellow"
            >
              View Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full border border-cream/30 px-3.5 py-1.5 text-xs font-bold hover:border-yellow hover:text-yellow"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b-2 border-ink bg-cream">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                tab === id
                  ? "bg-ink text-yellow"
                  : "text-ink hover:bg-yellow/50"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border-2 border-ink bg-yellow px-4 py-2.5 text-xs font-extrabold text-ink brutal-shadow-sm">
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-3xl font-extrabold text-ink">
                Welcome back, {session.name}
              </h1>
              <p className="mt-1 text-sm text-muted">
                Quick snapshot of TukkaTrivia Lahore operations.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { label: "Upcoming Events", value: stats.upcomingEvents, tone: "bg-yellow" },
                { label: "Pending Registrations", value: stats.pendingRegistrations, tone: "bg-orange text-cream" },
                { label: "Confirmed Seats", value: stats.confirmedSeats, tone: "bg-cream" },
                { label: "New Cafe Inquiries", value: stats.newPartnerInquiries, tone: "bg-cream" },
                { label: "New Private Requests", value: stats.newPrivateInquiries, tone: "bg-cream" },
                { label: "Total Events", value: stats.totalEvents, tone: "bg-cream" },
                { label: "Venues Saved", value: stats.venuesCount, tone: "bg-cream" },
              ].map((s) => (
                <div
                  key={s.label}
                  className={`rounded-2xl border-2 border-ink p-5 brutal-shadow-sm ${s.tone}`}
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-80">
                    {s.label}
                  </p>
                  <p className="mt-2 font-display text-4xl font-extrabold">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EVENTS */}
        {tab === "events" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-extrabold text-ink">Events ({events.length})</h2>
              <button
                type="button"
                onClick={() => setShowNewEvent((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-yellow px-5 py-2.5 text-xs font-extrabold text-ink brutal-shadow-sm"
              >
                <Plus className="h-4 w-4" />
                {showNewEvent ? "Close form" : "New Event"}
              </button>
            </div>

            {showNewEvent && (
              <form
                onSubmit={handleCreateEvent}
                className="rounded-2xl border-2 border-ink bg-cream p-6 brutal-shadow-sm grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <label className="block">
                  <span className="text-xs font-bold">Title *</span>
                  <input
                    required
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-bold">Theme tagline *</span>
                  <input
                    required
                    value={newEvent.theme}
                    onChange={(e) => setNewEvent({ ...newEvent, theme: e.target.value })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-bold">Category</span>
                  <select
                    value={newEvent.category}
                    onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  >
                    {TRIVIA_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-bold">Venue</span>
                  <select
                    value={newEvent.venueId}
                    onChange={(e) => setNewEvent({ ...newEvent, venueId: e.target.value })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  >
                    {venues.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} ({v.area})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-bold">Start date &amp; time (PKT)</span>
                  <input
                    type="datetime-local"
                    required
                    value={newEvent.startTime}
                    onChange={(e) => setNewEvent({ ...newEvent, startTime: e.target.value })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-bold">Artwork</span>
                  <select
                    value={newEvent.imageUrl}
                    onChange={(e) => setNewEvent({ ...newEvent, imageUrl: e.target.value })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  >
                    {IMAGE_PRESETS.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-bold">Price (PKR)</span>
                  <input
                    type="number"
                    min={0}
                    value={newEvent.pricePkr}
                    onChange={(e) => setNewEvent({ ...newEvent, pricePkr: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-bold">Capacity (seats)</span>
                  <input
                    type="number"
                    min={4}
                    value={newEvent.capacity}
                    onChange={(e) => setNewEvent({ ...newEvent, capacity: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-bold">Description *</span>
                  <textarea
                    rows={3}
                    required
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    className="mt-1 w-full rounded-xl border-2 border-ink bg-cream px-3 py-2 text-sm"
                  />
                </label>
                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4">
                  <label className="inline-flex items-center gap-2 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={newEvent.isDemo}
                      onChange={(e) => setNewEvent({ ...newEvent, isDemo: e.target.checked })}
                    />
                    Mark as Demo event
                  </label>
                  <button
                    type="submit"
                    className="rounded-full border-2 border-ink bg-ink px-6 py-2.5 text-xs font-extrabold text-yellow"
                  >
                    Create Event
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto rounded-2xl border-2 border-ink bg-cream">
              <table className="w-full text-left text-sm">
                <thead className="border-b-2 border-ink bg-ink font-mono text-[10px] uppercase tracking-wider text-yellow">
                  <tr>
                    <th className="px-4 py-3">Event</th>
                    <th className="px-4 py-3">Date (PKT)</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Seats</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/15">
                  {events.map((ev) => (
                    <tr key={ev.id}>
                      <td className="px-4 py-3">
                        <p className="font-bold text-ink">
                          {ev.title} {ev.isDemo && <DemoBadge compact />}
                        </p>
                        <p className="text-xs text-muted">{ev.venue?.name || "—"}</p>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">
                        {formatEventDate(ev.startTime)}
                        <br />
                        {formatEventTime(ev.startTime)}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">{formatPkr(ev.pricePkr)}</td>
                      <td className="px-4 py-3 font-mono text-xs">
                        {ev.confirmedSeats} conf / {ev.pendingSeats} pend / {ev.capacity} cap
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={ev.status}
                          onChange={(e) => handleEventStatus(ev.id, e.target.value as EventStatus)}
                          className="rounded-lg border border-ink bg-cream-deep px-2 py-1 text-xs font-bold"
                        >
                          <option value="draft">draft</option>
                          <option value="published">published</option>
                          <option value="cancelled">cancelled</option>
                          <option value="past">past</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <Link
                          href={`/events/${ev.slug}`}
                          target="_blank"
                          className="mr-2 inline-flex rounded-lg border border-ink p-1.5 hover:bg-yellow"
                          title="Preview"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                        {session.role === "admin" && (
                          <button
                            type="button"
                            onClick={() => handleDeleteEvent(ev.id, ev.title)}
                            className="inline-flex rounded-lg border border-ink p-1.5 text-orange-deep hover:bg-orange hover:text-cream"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* REGISTRATIONS */}
        {tab === "registrations" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-extrabold text-ink">
                Registrations ({filteredRegs.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={regEventFilter}
                  onChange={(e) => setRegEventFilter(e.target.value)}
                  className="rounded-xl border-2 border-ink bg-cream px-3 py-2 text-xs font-bold"
                >
                  <option value="all">All events</option>
                  {events.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.title}
                    </option>
                  ))}
                </select>
                <select
                  value={regStatusFilter}
                  onChange={(e) => setRegStatusFilter(e.target.value)}
                  className="rounded-xl border-2 border-ink bg-cream px-3 py-2 text-xs font-bold"
                >
                  <option value="all">All statuses</option>
                  <option value="pending">pending</option>
                  <option value="confirmed">confirmed</option>
                  <option value="waitlisted">waitlisted</option>
                  <option value="cancelled">cancelled</option>
                </select>
                <a
                  href={`/api/admin/registrations?${csvParams.toString()}`}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-yellow px-4 py-2 text-xs font-extrabold text-ink"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </a>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border-2 border-ink bg-cream">
              <table className="w-full text-left text-sm">
                <thead className="border-b-2 border-ink bg-ink font-mono text-[10px] uppercase tracking-wider text-yellow">
                  <tr>
                    <th className="px-4 py-3">Player / Team</th>
                    <th className="px-4 py-3">Event</th>
                    <th className="px-4 py-3">Seats</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Notes</th>
                    <th className="px-4 py-3 text-right">WhatsApp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/15">
                  {filteredRegs.map((r) => {
                    const ev = eventMap.get(r.eventId);
                    const waDigits = r.whatsapp.replace(/[^\d]/g, "");
                    const waMsg = encodeURIComponent(
                      `Salam ${r.fullName}! Reaching out from TukkaTrivia about your registration for "${ev?.title ?? "our trivia night"}" (${r.participantCount} ${r.participantCount === 1 ? "spot" : "spots"}).`
                    );
                    return (
                      <tr key={r.id}>
                        <td className="px-4 py-3">
                          <p className="font-bold text-ink">{r.fullName}</p>
                          <p className="text-xs text-muted">
                            {r.teamName ? `Team: ${r.teamName} · ` : "Individual · "}
                            {r.whatsapp}
                          </p>
                          <p className="text-[11px] text-muted">{r.email}</p>
                        </td>
                        <td className="px-4 py-3 text-xs">{ev?.title ?? r.eventId}</td>
                        <td className="px-4 py-3 font-mono font-bold">{r.participantCount}</td>
                        <td className="px-4 py-3">
                          <select
                            value={r.status}
                            onChange={(e) =>
                              handleUpdateRegistration(r.id, {
                                status: e.target.value as RegistrationStatus,
                              })
                            }
                            className="rounded-lg border border-ink bg-cream-deep px-2 py-1 text-xs font-bold"
                          >
                            <option value="pending">pending</option>
                            <option value="confirmed">confirmed</option>
                            <option value="waitlisted">waitlisted</option>
                            <option value="cancelled">cancelled</option>
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            defaultValue={r.adminNotes}
                            placeholder="Add note..."
                            onBlur={(e) => {
                              if (e.target.value !== r.adminNotes) {
                                handleUpdateRegistration(r.id, { adminNotes: e.target.value });
                              }
                            }}
                            className="w-40 rounded-lg border border-line bg-cream px-2 py-1 text-xs"
                          />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <a
                            href={`https://wa.me/${waDigits}?text=${waMsg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#25D366] px-3 py-1.5 text-[11px] font-bold text-ink border border-ink"
                          >
                            <MessageCircle className="h-3 w-3" />
                            Chat
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CAFE PARTNERSHIP INQUIRIES */}
        {tab === "partnerships" && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-ink">
              Cafe Partnership Inquiries ({partnerships.length})
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {partnerships.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border-2 border-ink bg-cream p-5 brutal-shadow-sm flex flex-col gap-4 md:flex-row md:items-start md:justify-between"
                >
                  <div className="space-y-1 text-sm max-w-2xl">
                    <h3 className="font-display text-xl font-extrabold text-ink">{inq.cafeName}</h3>
                    <p className="text-xs text-muted">
                      {inq.contactPerson} · {inq.location} · {inq.email} · {inq.whatsapp}
                    </p>
                    <p className="text-xs font-mono text-muted">
                      Instagram: {inq.instagram || "—"} · Capacity: {inq.capacity || "—"}
                    </p>
                    {inq.message && <p className="pt-2 text-ink/85">{inq.message}</p>}
                  </div>
                  <div className="flex flex-col gap-2 min-w-[200px]">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        handleUpdatePartner(inq.id, { status: e.target.value as InquiryStatus })
                      }
                      className="rounded-xl border-2 border-ink bg-yellow px-3 py-2 text-xs font-bold"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="in_talks">In talks</option>
                      <option value="partnered">Partnered</option>
                      <option value="declined">Declined</option>
                    </select>
                    <input
                      type="text"
                      defaultValue={inq.notes}
                      placeholder="Follow-up notes..."
                      onBlur={(e) => {
                        if (e.target.value !== inq.notes) {
                          handleUpdatePartner(inq.id, { notes: e.target.value });
                        }
                      }}
                      className="rounded-xl border border-ink bg-cream-deep px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRIVATE EVENT INQUIRIES */}
        {tab === "private" && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-ink">
              Private Event Inquiries ({privateInquiries.length})
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {privateInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border-2 border-ink bg-cream p-5 brutal-shadow-sm flex flex-col gap-4 md:flex-row md:items-start md:justify-between"
                >
                  <div className="space-y-1 text-sm max-w-2xl">
                    <h3 className="font-display text-xl font-extrabold text-ink">
                      {inq.eventType} — {inq.organization || inq.name}
                    </h3>
                    <p className="text-xs text-muted">
                      {inq.name} · {inq.email} · {inq.whatsapp}
                    </p>
                    <p className="text-xs font-mono text-muted">
                      Headcount: {inq.headcount} · Date: {inq.preferredDate || "TBD"} · Venue:{" "}
                      {inq.location || "TBD"}
                    </p>
                    {inq.message && <p className="pt-2 text-ink/85">{inq.message}</p>}
                  </div>
                  <div className="flex flex-col gap-2 min-w-[200px]">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        handleUpdatePrivate(inq.id, { status: e.target.value as InquiryStatus })
                      }
                      className="rounded-xl border-2 border-ink bg-yellow px-3 py-2 text-xs font-bold"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="in_talks">In talks</option>
                      <option value="partnered">Booked</option>
                      <option value="declined">Declined</option>
                    </select>
                    <input
                      type="text"
                      defaultValue={inq.notes}
                      placeholder="Quote / follow-up notes..."
                      onBlur={(e) => {
                        if (e.target.value !== inq.notes) {
                          handleUpdatePrivate(inq.id, { notes: e.target.value });
                        }
                      }}
                      className="rounded-xl border border-ink bg-cream-deep px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VENUES */}
        {tab === "venues" && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-ink">Venues ({venues.length})</h2>
            <form
              onSubmit={handleCreateVenue}
              className="rounded-2xl border-2 border-ink bg-cream p-5 grid grid-cols-1 gap-3 sm:grid-cols-4"
            >
              <input
                required
                placeholder="Venue name"
                value={newVenue.name}
                onChange={(e) => setNewVenue({ ...newVenue, name: e.target.value })}
                className="rounded-xl border-2 border-ink px-3 py-2 text-sm"
              />
              <select
                value={newVenue.area}
                onChange={(e) => setNewVenue({ ...newVenue, area: e.target.value })}
                className="rounded-xl border-2 border-ink px-3 py-2 text-sm"
              >
                {LAHORE_AREAS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
              <input
                required
                placeholder="Full address"
                value={newVenue.address}
                onChange={(e) => setNewVenue({ ...newVenue, address: e.target.value })}
                className="rounded-xl border-2 border-ink px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-full border-2 border-ink bg-yellow px-4 py-2 text-xs font-extrabold text-ink"
              >
                + Add Venue
              </button>
            </form>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {venues.map((v) => (
                <div
                  key={v.id}
                  className="flex items-start justify-between rounded-2xl border-2 border-ink bg-cream p-5"
                >
                  <div>
                    <p className="font-display text-lg font-extrabold text-ink">
                      {v.name} {v.isDemo && <DemoBadge compact />}
                    </p>
                    <p className="text-xs font-semibold text-orange-deep">{v.area}</p>
                    <p className="mt-1 text-xs text-muted">{v.address}</p>
                    <p className="mt-1 font-mono text-[11px] text-muted">Cap: {v.capacity}</p>
                  </div>
                  {session.role === "admin" && (
                    <button
                      type="button"
                      onClick={() => handleDeleteVenue(v.id, v.name)}
                      className="rounded-lg border border-ink p-1.5 text-orange-deep hover:bg-orange hover:text-cream"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LEADERBOARD */}
        {tab === "leaderboard" && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-ink">
              Leaderboard Scores ({leaderboard.length})
            </h2>
            <form
              onSubmit={handleAddScore}
              className="rounded-2xl border-2 border-ink bg-cream p-5 grid grid-cols-1 gap-3 sm:grid-cols-5"
            >
              <input
                required
                placeholder="Team name"
                value={newScore.teamName}
                onChange={(e) => setNewScore({ ...newScore, teamName: e.target.value })}
                className="rounded-xl border-2 border-ink px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Event label"
                value={newScore.eventLabel}
                onChange={(e) => setNewScore({ ...newScore, eventLabel: e.target.value })}
                className="rounded-xl border-2 border-ink px-3 py-2 text-sm"
              />
              <input
                type="number"
                required
                min={0}
                value={newScore.score}
                onChange={(e) => setNewScore({ ...newScore, score: Number(e.target.value) })}
                className="rounded-xl border-2 border-ink px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="YYYY-MM"
                value={newScore.month}
                onChange={(e) => setNewScore({ ...newScore, month: e.target.value })}
                className="rounded-xl border-2 border-ink px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-full border-2 border-ink bg-yellow px-4 py-2 text-xs font-extrabold text-ink"
              >
                + Add Score
              </button>
            </form>

            <div className="overflow-x-auto rounded-2xl border-2 border-ink bg-cream">
              <table className="w-full text-left text-sm">
                <thead className="border-b-2 border-ink bg-ink font-mono text-[10px] uppercase tracking-wider text-yellow">
                  <tr>
                    <th className="px-4 py-3">Team</th>
                    <th className="px-4 py-3">Night</th>
                    <th className="px-4 py-3">Month</th>
                    <th className="px-4 py-3 text-right">Score</th>
                    <th className="px-4 py-3 text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/15">
                  {leaderboard.map((row) => (
                    <tr key={row.id}>
                      <td className="px-4 py-3 font-bold">
                        {row.teamName} {row.isDemo && <DemoBadge compact />}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted">{row.eventLabel}</td>
                      <td className="px-4 py-3 font-mono text-xs">{row.month}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold">{row.score}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteScore(row.id)}
                          className="rounded-lg border border-ink p-1.5 text-orange-deep hover:bg-orange hover:text-cream"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
