import { SITE_CONFIG } from "@/lib/config";
import { getAvailability, slugify } from "@/lib/format";
import type {
  EnrichedEvent,
  EventStatus,
  InquiryStatus,
  LeaderboardEntry,
  PartnershipInquiry,
  PrivateEventInquiry,
  Registration,
  RegistrationStatus,
  TriviaEvent,
  Venue,
} from "@/lib/types";
import { newId, readDb, writeDb } from "./store";

function enrichEvent(
  event: TriviaEvent,
  venues: Venue[],
  registrations: Registration[]
): EnrichedEvent {
  const venue = venues.find((v) => v.id === event.venueId) ?? null;
  const eventRegs = registrations.filter((r) => r.eventId === event.id);
  const confirmedSeats = eventRegs
    .filter((r) => r.status === "confirmed")
    .reduce((sum, r) => sum + r.participantCount, 0);
  const pendingSeats = eventRegs
    .filter((r) => r.status === "pending")
    .reduce((sum, r) => sum + r.participantCount, 0);

  const takenSeats = SITE_CONFIG.holdPendingSpots
    ? confirmedSeats + pendingSeats
    : confirmedSeats;
  const spotsRemaining = Math.max(0, event.capacity - takenSeats);
  const { label, tone } = getAvailability(spotsRemaining, event.capacity, event.status);

  return {
    ...event,
    venue,
    confirmedSeats,
    pendingSeats,
    spotsRemaining,
    availabilityLabel: label,
    availabilityTone: tone,
  };
}

export function listEvents(options?: {
  includeAllStatuses?: boolean;
  includePast?: boolean;
  category?: string;
  area?: string;
  search?: string;
  date?: string; // YYYY-MM-DD in Asia/Karachi
}): EnrichedEvent[] {
  const db = readDb();
  const now = Date.now();

  let list = db.events.map((e) => enrichEvent(e, db.venues, db.registrations));

  if (!options?.includeAllStatuses) {
    list = list.filter((e) => e.status === "published" || e.status === "cancelled");
  }
  if (!options?.includePast && !options?.includeAllStatuses) {
    list = list.filter((e) => new Date(e.startTime).getTime() >= now - 3 * 60 * 60 * 1000);
  }
  if (options?.category && options.category !== "All") {
    list = list.filter((e) => e.category.toLowerCase() === options.category!.toLowerCase());
  }
  if (options?.area && options.area !== "All") {
    list = list.filter(
      (e) => e.venue?.area.toLowerCase() === options.area!.toLowerCase()
    );
  }
  if (options?.search?.trim()) {
    const q = options.search.trim().toLowerCase();
    list = list.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.theme.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        (e.venue?.name.toLowerCase().includes(q) ?? false) ||
        (e.venue?.area.toLowerCase().includes(q) ?? false)
    );
  }
  if (options?.date) {
    list = list.filter((e) => {
      const pktDate = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Karachi",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date(e.startTime));
      return pktDate === options.date;
    });
  }

  return list.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
}

export function getEventBySlug(slug: string): EnrichedEvent | null {
  const db = readDb();
  const event = db.events.find((e) => e.slug === slug);
  if (!event) return null;
  return enrichEvent(event, db.venues, db.registrations);
}

export function getEventById(id: string): EnrichedEvent | null {
  const db = readDb();
  const event = db.events.find((e) => e.id === id);
  if (!event) return null;
  return enrichEvent(event, db.venues, db.registrations);
}

export function createEvent(input: {
  title: string;
  slug?: string;
  theme: string;
  category: string;
  description: string;
  venueId: string;
  startTime: string;
  durationMinutes: number;
  pricePkr: number;
  priceLabel: string;
  capacity: number;
  teamSizeMin: number;
  teamSizeMax: number;
  imageUrl: string;
  cancellationPolicy: string;
  status: EventStatus;
  isDemo?: boolean;
}): EnrichedEvent {
  const db = readDb();
  const baseSlug = slugify(input.slug?.trim() || input.title);
  let slug = baseSlug || newId("event");
  if (db.events.some((e) => e.slug === slug)) {
    slug = `${slug}-${Math.random().toString(36).slice(2, 6)}`;
  }

  const now = new Date().toISOString();
  const event: TriviaEvent = {
    id: newId("evt"),
    slug,
    title: input.title,
    theme: input.theme,
    category: input.category,
    description: input.description,
    venueId: input.venueId,
    startTime: new Date(input.startTime).toISOString(),
    durationMinutes: input.durationMinutes,
    pricePkr: input.pricePkr,
    priceLabel: input.priceLabel,
    capacity: input.capacity,
    teamSizeMin: input.teamSizeMin,
    teamSizeMax: input.teamSizeMax,
    imageUrl: input.imageUrl,
    faqs: [
      {
        question: "Can I register solo or do I need a team?",
        answer: "Both work! Solo players are paired into a team on arrival.",
      },
      {
        question: "How is payment collected?",
        answer: "Our team confirms via WhatsApp with bank transfer, JazzCash, or Easypaisa details.",
      },
    ],
    cancellationPolicy: input.cancellationPolicy,
    status: input.status,
    isDemo: Boolean(input.isDemo),
    createdAt: now,
    updatedAt: now,
  };

  db.events.push(event);
  writeDb(db);
  return enrichEvent(event, db.venues, db.registrations);
}

export function updateEvent(id: string, patch: Partial<TriviaEvent>): EnrichedEvent | null {
  const db = readDb();
  const index = db.events.findIndex((e) => e.id === id);
  if (index === -1) return null;

  const updated: TriviaEvent = {
    ...db.events[index],
    ...patch,
    id: db.events[index].id,
    updatedAt: new Date().toISOString(),
  };
  if (patch.startTime) {
    updated.startTime = new Date(patch.startTime).toISOString();
  }
  db.events[index] = updated;
  writeDb(db);
  return enrichEvent(updated, db.venues, db.registrations);
}

export function deleteEvent(id: string): boolean {
  const db = readDb();
  const next = db.events.filter((e) => e.id !== id);
  if (next.length === db.events.length) return false;
  db.events = next;
  db.registrations = db.registrations.filter((r) => r.eventId !== id);
  writeDb(db);
  return true;
}

/* Venues */
export function listVenues(): Venue[] {
  return readDb().venues;
}

export function createVenue(input: Omit<Venue, "id" | "createdAt">): Venue {
  const db = readDb();
  const venue: Venue = {
    ...input,
    id: newId("venue"),
    createdAt: new Date().toISOString(),
  };
  db.venues.push(venue);
  writeDb(db);
  return venue;
}

export function updateVenue(id: string, patch: Partial<Venue>): Venue | null {
  const db = readDb();
  const idx = db.venues.findIndex((v) => v.id === id);
  if (idx === -1) return null;
  db.venues[idx] = { ...db.venues[idx], ...patch, id };
  writeDb(db);
  return db.venues[idx];
}

export function deleteVenue(id: string): boolean {
  const db = readDb();
  const next = db.venues.filter((v) => v.id !== id);
  if (next.length === db.venues.length) return false;
  db.venues = next;
  writeDb(db);
  return true;
}

/* Registrations */
export function listRegistrations(options?: {
  eventId?: string;
  status?: RegistrationStatus;
}): Registration[] {
  let list = [...readDb().registrations];
  if (options?.eventId) list = list.filter((r) => r.eventId === options.eventId);
  if (options?.status) list = list.filter((r) => r.status === options.status);
  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function createRegistration(input: {
  eventId: string;
  fullName: string;
  email: string;
  whatsapp: string;
  registrationType: "individual" | "team";
  teamName: string;
  participantCount: number;
}): { registration: Registration; event: EnrichedEvent } | { error: string; status: number } {
  const db = readDb();
  const event = db.events.find((e) => e.id === input.eventId);
  if (!event || event.status === "draft") {
    return { error: "This event is not open for registration.", status: 404 };
  }
  if (event.status === "cancelled") {
    return { error: "This event has been cancelled.", status: 400 };
  }

  const enriched = enrichEvent(event, db.venues, db.registrations);
  if (input.registrationType === "team") {
    if (
      input.participantCount < event.teamSizeMin ||
      input.participantCount > event.teamSizeMax
    ) {
      return {
        error: `Team size for this event must be between ${event.teamSizeMin} and ${event.teamSizeMax} players.`,
        status: 400,
      };
    }
  }
  if (enriched.spotsRemaining < input.participantCount) {
    return {
      error:
        enriched.spotsRemaining === 0
          ? "Sorry, this night is currently sold out. Message us on WhatsApp to join the waitlist."
          : `Only ${enriched.spotsRemaining} spot${enriched.spotsRemaining === 1 ? "" : "s"} remaining for this night.`,
      status: 409,
    };
  }

  const registration: Registration = {
    id: newId("reg"),
    eventId: input.eventId,
    fullName: input.fullName,
    email: input.email,
    whatsapp: input.whatsapp,
    registrationType: input.registrationType,
    teamName: input.registrationType === "team" ? input.teamName : "",
    participantCount: input.participantCount,
    status: "pending",
    adminNotes: "",
    createdAt: new Date().toISOString(),
  };

  db.registrations.push(registration);
  writeDb(db);
  return {
    registration,
    event: enrichEvent(event, db.venues, db.registrations),
  };
}

export function updateRegistration(
  id: string,
  patch: { status?: RegistrationStatus; adminNotes?: string }
): Registration | null {
  const db = readDb();
  const idx = db.registrations.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  db.registrations[idx] = { ...db.registrations[idx], ...patch };
  writeDb(db);
  return db.registrations[idx];
}

/* Partnership Inquiries */
export function listPartnershipInquiries(): PartnershipInquiry[] {
  return [...readDb().partnershipInquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function createPartnershipInquiry(
  input: Omit<PartnershipInquiry, "id" | "status" | "notes" | "createdAt">
): PartnershipInquiry {
  const db = readDb();
  const entry: PartnershipInquiry = {
    ...input,
    id: newId("part"),
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  };
  db.partnershipInquiries.push(entry);
  writeDb(db);
  return entry;
}

export function updatePartnershipInquiry(
  id: string,
  patch: { status?: InquiryStatus; notes?: string }
): PartnershipInquiry | null {
  const db = readDb();
  const idx = db.partnershipInquiries.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  db.partnershipInquiries[idx] = { ...db.partnershipInquiries[idx], ...patch };
  writeDb(db);
  return db.partnershipInquiries[idx];
}

/* Private Event Inquiries */
export function listPrivateEventInquiries(): PrivateEventInquiry[] {
  return [...readDb().privateEventInquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function createPrivateEventInquiry(
  input: Omit<PrivateEventInquiry, "id" | "status" | "notes" | "createdAt">
): PrivateEventInquiry {
  const db = readDb();
  const entry: PrivateEventInquiry = {
    ...input,
    id: newId("priv"),
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  };
  db.privateEventInquiries.push(entry);
  writeDb(db);
  return entry;
}

export function updatePrivateEventInquiry(
  id: string,
  patch: { status?: InquiryStatus; notes?: string }
): PrivateEventInquiry | null {
  const db = readDb();
  const idx = db.privateEventInquiries.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  db.privateEventInquiries[idx] = { ...db.privateEventInquiries[idx], ...patch };
  writeDb(db);
  return db.privateEventInquiries[idx];
}

/* Leaderboard */
export function listLeaderboard(month?: string): LeaderboardEntry[] {
  let list = [...readDb().leaderboard];
  if (month) list = list.filter((entry) => entry.month === month);
  return list.sort((a, b) => b.score - a.score);
}

export function addLeaderboardEntry(
  input: Omit<LeaderboardEntry, "id" | "createdAt">
): LeaderboardEntry {
  const db = readDb();
  const entry: LeaderboardEntry = {
    ...input,
    id: newId("lb"),
    createdAt: new Date().toISOString(),
  };
  db.leaderboard.push(entry);
  writeDb(db);
  return entry;
}

export function deleteLeaderboardEntry(id: string): boolean {
  const db = readDb();
  const next = db.leaderboard.filter((e) => e.id !== id);
  if (next.length === db.leaderboard.length) return false;
  db.leaderboard = next;
  writeDb(db);
  return true;
}

export function getDashboardStats() {
  const db = readDb();
  const now = Date.now();
  const upcomingEvents = db.events.filter(
    (e) => e.status === "published" && new Date(e.startTime).getTime() >= now
  ).length;
  const pendingRegistrations = db.registrations.filter((r) => r.status === "pending").length;
  const confirmedSeats = db.registrations
    .filter((r) => r.status === "confirmed")
    .reduce((sum, r) => sum + r.participantCount, 0);
  const newPartnerInquiries = db.partnershipInquiries.filter((i) => i.status === "new").length;
  const newPrivateInquiries = db.privateEventInquiries.filter((i) => i.status === "new").length;
  return {
    upcomingEvents,
    totalEvents: db.events.length,
    pendingRegistrations,
    confirmedSeats,
    newPartnerInquiries,
    newPrivateInquiries,
    venuesCount: db.venues.length,
  };
}
